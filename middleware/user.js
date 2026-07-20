const jwt=require("jsonwebtoken")

const {USER_JWT_SECRET}=require("../config");
//const { de } = require("zod/v4/locales");
function userMiddleware(req,res,next){
    const token=req.headers.token;
    const decoded=jwt.verify(token,USER_JWT_SECRET);
    if(decoded){
        req.userID=decoded.id;
        next()
    }else{
        res.status(403).json({
            message:"You Are Not Signed In"
        })
    }
}
module.exports={
    userMiddleware:userMiddleware
    
}