const jwt=require("jsonwebtoken")
const {ADMIN_JWT_SECRET}=require("../config");

function adminMiddleware(req,res,next){
    let decoded;
    try{
        // verify throws on a missing, invalid or expired token
        decoded=jwt.verify(req.headers.token,ADMIN_JWT_SECRET);
    }catch(e){
        return res.status(401).json({
            message:"You are not signed in"
        })
    }
    req.userID=decoded.id;
    next()
}

module.exports={
    adminMiddleware:adminMiddleware
}
