const {Router}=require("express");
const { userMiddleware }=require("../middleware/user");
const { purchaseModel, courseModel }=require("../db");
const courseRouter=Router();


courseRouter.post ("/purchase",userMiddleware,async function(req,res){
    const userID=req.userID;
    const courseID=req.body.courseID;

    await purchaseModel.create({
        userID,
        courseID
    })
    res.json({
        message:"You have successfully model the course"
    })
})
courseRouter.get("/preview",async function(req,res){
    const courses=await courseModel.find({});
    res.json({
        courses
    })
})
module.exports={
    courseRouter:courseRouter
}