const mongoose=require("mongoose");
const {Router}=require("express");
const { userMiddleware }=require("../middleware/user");
const { purchaseModel, courseModel }=require("../db");
const courseRouter=Router();


courseRouter.post ("/purchase",userMiddleware,async function(req,res){
    const userID=req.userID;
    const courseID=req.body.courseID;

    if(typeof courseID!=="string" || !mongoose.isValidObjectId(courseID) || !await courseModel.exists({_id:courseID})){
        return res.status(404).json({
            message:"Course not found"
        })
    }
    if(await purchaseModel.exists({userID,courseID})){
        return res.status(409).json({
            message:"You already own this course"
        })
    }
    await purchaseModel.create({
        userID,
        courseID
    })
    res.json({
        message:"You have successfully purchased the course"
    })
})
courseRouter.get("/preview",async function(req,res){
    const courses=await courseModel.find({}).sort({_id:-1}).populate("creatorID","FirstName LastName -_id");
    res.json({
        courses
    })
})
module.exports={
    courseRouter:courseRouter
}