require('dotenv').config()
const express=require("express");
const cors=require("cors");
const mongoose=require("mongoose");
const app=express();
app.use(cors());
app.use(express.json());

//////express routing\\\\\\\\\\/
const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter}=require("./routes/admin");
const { roadmapRouter }=require("./routes/roadmap");
const { chatRouter }=require("./routes/chat");

app.use("/user",userRouter);
app.use("/course",courseRouter);
app.use("/admin",adminRouter);
app.use("/roadmap",roadmapRouter);
app.use("/chat",chatRouter);

// Express 5 forwards errors thrown in async routes here.
app.use(function(err,req,res,next){
    if(res.headersSent) return next(err);
    const status=err.name==="CastError" ? 400 : (err.status || 500);
    if(status>=500) console.error(err);
    res.status(status).json({
        message:status>=500 && !err.expose ? "Something went wrong" : err.message
    })
})

/////////////db connection\\\\\\\\\\\\\\\/
async function main() {
    const port=process.env.PORT || 3000;
    await mongoose.connect(process.env.MONGO_URL);
    console.log("connected to MongoDB");
    app.listen(port,()=>console.log("listening on port "+port));
}
main().catch(function(err){
    console.error("Could not start:",err.message);
    process.exit(1);
});
