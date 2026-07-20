const jwt=require("jsonwebtoken")

const {ADMIN_JWT_SECRET}=require("../config");
//const { de } = require("zod/v4/locales");
function adminMiddleware(req,res,next){
    console.log("Body:", req.body);
    console.log("Headers:", req.headers);
    const token = req.headers.token;
    console.log("Token:", token);
    const decoded=jwt.verify(token,ADMIN_JWT_SECRET);
    if(decoded){
        req.userID=decoded.id;
        next()
    }else{
        res.status(403).json({
            message:"you are not signed in"
        })
    }
}

module.exports={
    adminMiddleware:adminMiddleware
}
