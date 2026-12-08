const jwt=require("jsonwebtoken")
const {USER_JWT_SECRET}=require("../config");

function userMiddleware(req,res,next){
    let decoded;
    try{
        // verify throws on a missing, invalid or expired token
        decoded=jwt.verify(req.headers.token,USER_JWT_SECRET);
    }catch(e){
        return res.status(401).json({
            message:"You are not signed in"
        })
    }
    req.userID=decoded.id;
    next()
}

module.exports={
    userMiddleware:userMiddleware
}
