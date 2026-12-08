// Per-user limit for the routes that cost money. In memory, so it resets on
// restart and is per process. Use after userMiddleware.
function rateLimit({max,windowMs}){
    const hits=new Map();
    return function(req,res,next){
        const now=Date.now();
        const recent=(hits.get(req.userID) || []).filter((t)=>now-t<windowMs);
        if(recent.length>=max){
            return res.status(429).json({
                message:"You've reached the limit for now. Please try again later."
            })
        }
        recent.push(now);
        hits.set(req.userID,recent);
        next();
    }
}
module.exports={ rateLimit }
