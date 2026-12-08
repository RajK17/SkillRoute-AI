const { default: mongoose } = require("mongoose")
const Schema=mongoose.Schema;
const ObjectId=mongoose.Schema.Types.ObjectId;

const userSchema=new Schema({
    Object_id:ObjectId,
    email:{type:String,unique:true},
    password:String,
    FirstName:String,
    LastName:String
})

const adminSchema=new Schema({
    Object_id:ObjectId,
    email:{type:String,unique:true},
    password:String,
    FirstName:String,
    LastName:String
})



const courseSchema=new Schema({
    title:String,
    description:String,
    price:Number,
    imageURL:String,
    creatorID:{type:ObjectId,ref:"admin"},
    category:String, // a career path id, see lib/careerPaths.js
    level:String,
    durationHours:Number,
    language:String,
    topics:[String],
    outcomes:[String]
})

const purchaseSchema=new Schema({
    // userID:ObjectId,
    // courseID:ObjectId
    
    userID:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user"
    }],
    courseID:[{
        type: mongoose.Schema.Types.ObjectId,
        ref:"course"
    }]
})

// The onboarding answers, kept separately so they survive a failed generation.
const roadmapOptionsSchema=new Schema({
    userID:{type:ObjectId,ref:"user",unique:true,required:true},
    careerPathId:{type:String,required:true},
    currentEducation:String,
    currentSkills:String,
    programmingLanguages:String,
    projects:String,
    experience:String,
    careerGoal:String,
    preferredTimeline:String,
    dailyStudyHours:String
},{timestamps:true})

const checklistItemSchema=new Schema({
    key:String,
    label:String,
    title:String,
    detail:String,
    url:String,
    done:{type:Boolean,default:false}
},{_id:false})

const roadmapSchema=new Schema({
    userID:{type:ObjectId,ref:"user",unique:true,required:true},
    careerPathId:String,
    summary:String,
    knownSkills:[String],
    missingSkills:[String],
    basedOn:Schema.Types.Mixed, // the answers this roadmap was made from
    weeks:[{
        week:Number,
        title:String,
        goal:String,
        subtopics:[String],
        checklist:[checklistItemSchema]
    }]
},{timestamps:true})

const chatMessageSchema=new Schema({
    userID:{type:ObjectId,ref:"user",index:true,required:true},
    role:{type:String,enum:["user","assistant"]},
    content:String
},{timestamps:true})

const userModel=mongoose.model("user",userSchema);
const adminModel=mongoose.model("admin",adminSchema);
const courseModel=mongoose.model("course",courseSchema);
const purchaseModel=mongoose.model("purchase",purchaseSchema);
const roadmapOptionsModel=mongoose.model("roadmapOptions",roadmapOptionsSchema);
const roadmapModel=mongoose.model("roadmap",roadmapSchema);
const chatMessageModel=mongoose.model("chatMessage",chatMessageSchema);

module.exports=({
    userModel,
    adminModel,
    courseModel,
    purchaseModel,
    roadmapOptionsModel,
    roadmapModel,
    chatMessageModel
})


