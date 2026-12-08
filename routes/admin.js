const {Router}=require("express");
const {adminModel, courseModel}=require("../db");
const jwt=require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { signupSchema, signinSchema, courseSchema, firstError }=require("../lib/validation");
const {ADMIN_JWT_SECRET, ADMIN_SIGNUP_CODE}=require("../config");
const { adminMiddleware } = require("../middleware/admin");
const adminRouter=Router();

adminRouter.post("/signup",async function(req,res){
    if(!ADMIN_SIGNUP_CODE || req.body?.signupCode!==ADMIN_SIGNUP_CODE){
        return res.status(403).json({
            message:"A valid admin signup code is required"
        })
    }
    const parsed=signupSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:firstError(parsed.error)
        })
    }
    const {email,password,FirstName,LastName}=parsed.data;
    const hashedpassword= await bcrypt.hash(password,10);
    try{
        await adminModel.create({
            email:email,
            password:hashedpassword,
            FirstName:FirstName,
            LastName:LastName
        })
    }catch(e){
        if(e.code!==11000) throw e;
        return res.status(409).json({
            message:"user already exists"
        })
    }
    res.json({
        message:"user created successfully"
    })
})
adminRouter.post("/signin",async function(req,res){
    const parsed=signinSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:"Email and password are required"
        })
    }
    const {email,password}=parsed.data;

    const existingemail=await adminModel.findOne({
        email:email
    })
    if(!existingemail){
        return res.status(403).json({
            message:"Email does not exist"
        })
    }
    const passwordmatch= await bcrypt.compare(password,existingemail.password);
    if(passwordmatch){
        const token=jwt.sign({
            id:existingemail._id
        },ADMIN_JWT_SECRET);
        res.json({
            token:token
        })
    }else {
        res.status(403).json({
            message:"incorrect password"
        })
    }
})

adminRouter.post("/course",adminMiddleware,async function(req,res){
    const adminID=req.userID;
    const parsed=courseSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:firstError(parsed.error)
        })
    }

    const course=await courseModel.create({
        ...parsed.data,
        creatorID:adminID
    })
    res.json({
        message:"course created",
        courseID:course._id 

    })
})

adminRouter.put("/course",adminMiddleware,async function(req,res){
    const adminID=req.userID;
    const parsed=courseSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:firstError(parsed.error)
        })
    }
    const courseID=String(req.body.courseID);

    const course=await courseModel.findOneAndUpdate({
        _id:courseID,
        creatorID:adminID
    },{
        $set:parsed.data
    })
    if(!course){
        return res.status(404).json({
            message:"Course not found"
        })
    }
    res.json({
        message:"course updated",
        courseID:course._id 

    })

})
adminRouter.get("/course/bulk",adminMiddleware,async function(req,res){
    const adminID=req.userID;

    const courses=await courseModel.find({
        creatorID:adminID
    })
    res.json({
        courses
    })
})

adminRouter.get("/profile",adminMiddleware,async function(req,res){
    const account=await adminModel.findById(req.userID).select("email FirstName LastName");
    if(!account){
        return res.status(404).json({
            message:"Account not found"
        })
    }
    res.json({
        profile:account
    })
})

module.exports={
    adminRouter:adminRouter
}