const { default: mongoose } = require("mongoose")
console.log("connected babe")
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
    creatorID:ObjectId 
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

const userModel=mongoose.model("user",userSchema);
const adminModel=mongoose.model("admin",adminSchema);
const courseModel=mongoose.model("course",courseSchema);
const purchaseModel=mongoose.model("purchase",purchaseSchema);

module.exports=({
    userModel,
    adminModel,
    courseModel,
    purchaseModel
})


