const {Router}=require("express");
const {adminModel, courseModel}=require("../db");
const z=require("zod");
const jwt=require("jsonwebtoken");
const bcrypt = require("bcrypt");
const {ADMIN_JWT_SECRET}=require("../config");
const { adminMiddleware } = require("../middleware/admin");
const adminRouter=Router();

adminRouter.post("/signup",async function(req,res){
    const email=req.body.email;
    const password=req.body.password;
    const FirstName=req.body.FirstName;
    const LastName=req.body.LastName;
    // The zod logic
    const requiredbody=z.object({
        email: z.email().min(3).max(100),
        password:z.string().min(3).max(100),
        FirstName:z.string(),
        LastName:z.string()
    })
    //checking the credentials
    const parsedwithsucess=requiredbody.safeParse(req.body);
    if(!parsedwithsucess.success){
        return res.json({
            message:"Invalid credentials",
            error:parsedwithsucess.error
        })
    }
    const hashedpassword= await bcrypt.hash(password,5);
    console.log(parsedwithsucess);
    //check in the database
    try{
        await adminModel.create({
        email:email,
        password:hashedpassword,
        FirstName:FirstName,
        LastName:LastName
    })   
    }catch(e){
        res.json({
            message:"user already exits"
        })
    }
    res.json({
        message:"user created successfully"
    })
})
adminRouter.post("/signin",async function(req,res){
    const {email,password}=req.body;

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
        res.status(403)({
            message:"incorrect password"
        })
    }
})

adminRouter.post("/course",adminMiddleware,async function(req,res){
    const adminID=req.userID;
    const {title,description,price,imageURL,creatorID }=req.body;

    const course=await courseModel.create({
        title:title,
        description:description,
        price:price,
        imageURL:imageURL,
        creatorID:adminID
    })
    res.json({
        message:"course created",
        courseID:course._id 

    })
})

adminRouter.put("/course",adminMiddleware,async function(req,res){
    const adminID=req.userID;
    const {title,description,price,imageURL,courseID }=req.body;

    const course=await courseModel.updateOne({
        _id:courseID,
        creatorID:adminID
    },{
        title:title,
        description:description,
        price:price,
        imageURL:imageURL,
    })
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
        message:"course updated",
        courses
    })
})

module.exports={
    adminRouter:adminRouter
}