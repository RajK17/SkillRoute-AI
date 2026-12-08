const {Router}=require("express");
const z=require("zod");
const { userMiddleware }=require("../middleware/user");
const { chatMessageModel, roadmapModel, roadmapOptionsModel }=require("../db");
const { rateLimit }=require("../lib/rateLimit");
const { streamChat, AiError }=require("../lib/ai");
const chatRouter=Router();

chatRouter.use(userMiddleware);

const CONTEXT_MESSAGES=20;
const messageSchema=z.object({ message:z.string().trim().min(1).max(2000) });

async function recentMessages(userID,limit){
    const messages=await chatMessageModel.find({userID}).sort({_id:-1}).limit(limit).select("role content");
    return messages.reverse();
}

chatRouter.get("/",async function(req,res){
    res.json({ messages:await recentMessages(req.userID,100) })
})

chatRouter.delete("/",async function(req,res){
    await chatMessageModel.deleteMany({userID:req.userID});
    res.json({ message:"chat cleared" })
})

// Streams newline-separated JSON: {type:"text",text}, then {type:"done"} or {type:"error",message}
chatRouter.post("/",rateLimit({max:40,windowMs:60*60*1000}),async function(req,res){
    const parsed=messageSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:"Message must be between 1 and 2000 characters"
        })
    }
    const userID=req.userID;
    const content=parsed.data.message;
    const [history,options,roadmap]=await Promise.all([
        recentMessages(userID,CONTEXT_MESSAGES),
        roadmapOptionsModel.findOne({userID}),
        roadmapModel.findOne({userID})
    ]);
    const messages=history.map((m)=>({role:m.role,content:m.content}));
    messages.push({role:"user",content});

    const abort=new AbortController();
    res.on("close",()=>abort.abort()); // the user pressed Stop or left

    function send(event){
        if(res.destroyed) return;
        if(!res.headersSent) res.setHeader("Content-Type","application/x-ndjson");
        res.write(JSON.stringify(event)+"\n");
    }

    try{
        const reply=await streamChat({
            options,roadmap,messages,
            onText:(text)=>send({type:"text",text}),
            signal:abort.signal
        });
        // Saved as a pair, so the history always alternates user and assistant.
        if(reply.trim()){
            await chatMessageModel.insertMany([
                {userID,role:"user",content},
                {userID,role:"assistant",content:reply}
            ],{ordered:true});
        }
        send(reply.trim() ? {type:"done"} : {type:"error",message:"The AI sent an empty reply. Please try again."});
    }catch(err){
        // Before any text was sent, a normal error response is clearer.
        if(!res.headersSent) throw err;
        if(!(err instanceof AiError)) console.error(err);
        send({type:"error",message:err instanceof AiError ? err.message : "Something went wrong"});
    }
    res.end();
})

module.exports={
    chatRouter:chatRouter
}
