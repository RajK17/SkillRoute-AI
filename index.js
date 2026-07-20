require('dotenv').config()
console.log(process.env.MONGO_URL)
const express=require("express");
const jwt=require("jsonwebtoken");
const mongoose=require("mongoose");
const JWT_SECRET="helllodawg"
const app=express();
app.use(express.json());
// const {userRouter}= require("/Applications/cohort-webdev/courseapp/routes/user.js");
// const {courseRouter}=require("/Applications/cohort-webdev/courseapp/routes/course.js");

//////express routing\\\\\\\\\\/
const { userRouter } = require("./routes/user");
const { courseRouter } = require("./routes/course");
const { adminRouter}=require("./routes/admin");

app.use("/user",userRouter);
app.use("/course",courseRouter);
app.use("/admin",adminRouter);



/////////////db connection\\\\\\\\\\\\\\\/
async function main() {
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000);
    console.log("listening on port 3000");

}
main();




