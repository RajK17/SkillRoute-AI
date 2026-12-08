const {Router}=require("express");
const z=require("zod");
const { userMiddleware }=require("../middleware/user");
const { roadmapModel, roadmapOptionsModel }=require("../db");
const { firstError }=require("../lib/validation");
const { rateLimit }=require("../lib/rateLimit");
const { generateRoadmap }=require("../lib/ai");
const CAREER_PATHS=require("../lib/careerPaths");
const roadmapRouter=Router();

roadmapRouter.use(userMiddleware);

const answer=z.string().trim().max(1000).default("");
const optionsSchema=z.object({
    careerPathId:z.enum(Object.keys(CAREER_PATHS)),
    currentEducation:answer,
    currentSkills:answer,
    programmingLanguages:answer,
    projects:answer,
    experience:answer,
    careerGoal:answer,
    preferredTimeline:answer,
    dailyStudyHours:answer
})

// Without these, everyone on a path would get the same generic plan.
const REQUIRED_TO_GENERATE=["currentSkills","preferredTimeline","dailyStudyHours"];

const progressSchema=z.object({
    weekId:z.string().regex(/^[0-9a-f]{24}$/),
    itemKey:z.string().max(50),
    done:z.boolean()
})

roadmapRouter.get("/",async function(req,res){
    const [options,roadmap]=await Promise.all([
        roadmapOptionsModel.findOne({userID:req.userID}),
        roadmapModel.findOne({userID:req.userID})
    ]);
    res.json({ options, roadmap })
})

roadmapRouter.put("/options",async function(req,res){
    const parsed=optionsSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:firstError(parsed.error)
        })
    }
    const options=await roadmapOptionsModel.findOneAndUpdate(
        {userID:req.userID},
        {$set:parsed.data},
        {upsert:true,returnDocument:"after"}
    );
    res.json({ options })
})

// Users with a generation running, so a double click can't pay for two.
const generating=new Set();

// Runs before the rate limit, so a rejected request doesn't use up a generation.
async function loadOptions(req,res,next){
    const options=await roadmapOptionsModel.findOne({userID:req.userID});
    if(!options){
        return res.status(400).json({
            message:"Fill in your roadmap options first"
        })
    }
    if(REQUIRED_TO_GENERATE.some((key)=>!options[key])){
        return res.status(400).json({
            message:"Add your current skills, timeline and daily study hours so the roadmap fits you"
        })
    }
    req.options=options;
    next();
}

roadmapRouter.post("/generate",loadOptions,function(req,res,next){
    if(generating.has(req.userID)){
        return res.status(409).json({
            message:"Your roadmap is already being generated"
        })
    }
    next();
},rateLimit({max:5,windowMs:60*60*1000}),async function(req,res){
    generating.add(req.userID);
    try{
        const options=req.options;
        const basedOn=Object.fromEntries(Object.keys(optionsSchema.shape).map((key)=>[key,options[key]]));
        const generated=await generateRoadmap(options);
        const roadmap=await roadmapModel.findOneAndUpdate(
            {userID:req.userID},
            {$set:{careerPathId:options.careerPathId,basedOn,...generated}},
            {upsert:true,returnDocument:"after",runValidators:true}
        );
        res.json({ roadmap })
    }finally{
        generating.delete(req.userID);
    }
})

roadmapRouter.patch("/progress",async function(req,res){
    const parsed=progressSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:firstError(parsed.error)
        })
    }
    const {weekId,itemKey,done}=parsed.data;
    const result=await roadmapModel.updateOne(
        {userID:req.userID,weeks:{$elemMatch:{_id:weekId,"checklist.key":itemKey}}},
        {$set:{"weeks.$[w].checklist.$[i].done":done}},
        {arrayFilters:[{"w._id":weekId},{"i.key":itemKey}]}
    );
    if(result.matchedCount===0){
        return res.status(404).json({
            message:"Roadmap item not found"
        })
    }
    res.json({ message:"progress saved" })
})

module.exports={
    roadmapRouter:roadmapRouter
}
