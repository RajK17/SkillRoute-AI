const {Router}=require("express");
const {userModel, purchaseModel}=require("../db");
const jwt=require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { signupSchema, signinSchema, firstError }=require("../lib/validation");
const { USER_JWT_SECRET }=require("../config");
const { userMiddleware } = require("../middleware/user");
const userRouter=Router();


userRouter.post("/signup",async function(req,res){
    const parsed=signupSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:firstError(parsed.error)
        })
    }
    const {email,password,FirstName,LastName}=parsed.data;
    const hashedpassword= await bcrypt.hash(password,10);
    try{
        await userModel.create({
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
userRouter.post("/signin",async function(req,res){
    const parsed=signinSchema.safeParse(req.body);
    if(!parsed.success){
        return res.status(400).json({
            message:"Email and password are required"
        })
    }
    const {email,password}=parsed.data;

    const existingemail=await userModel.findOne({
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
        },USER_JWT_SECRET);
        res.json({
            token:token
        })
    }else {
        res.status(403).json({
            message:"incorrect password"
        })
    }

})

userRouter.get("/purchases",userMiddleware,async function(req,res){
    const userID=req.userID;
    const purchases=await purchaseModel.find({
        userID
    }).populate("courseID");
    res.json({
        purchases
    })
})

userRouter.get("/profile",userMiddleware,async function(req,res){
    const account=await userModel.findById(req.userID).select("email FirstName LastName");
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
    userRouter:userRouter
}