const z=require("zod");
const CAREER_PATHS=require("./careerPaths");

const LEVELS=["Beginner","Intermediate","Advanced"];

const signupSchema=z.object({
    email:z.email().min(3).max(100),
    password:z.string().min(3).max(100),
    FirstName:z.string().trim().min(1).max(100),
    LastName:z.string().trim().min(1).max(100)
})

const signinSchema=z.object({
    email:z.string().min(1),
    password:z.string().min(1)
})

const courseSchema=z.object({
    title:z.string().trim().min(1,"is required").max(200),
    description:z.string().trim().max(5000).default(""),
    price:z.number("must be a number").min(0,"can't be negative"),
    imageURL:z.string().trim().max(2000).default(""),
    category:z.enum(["",...Object.keys(CAREER_PATHS)]).default(""),
    level:z.enum(["",...LEVELS]).default(""),
    durationHours:z.number().min(0).max(1000).nullable().default(null),
    language:z.string().trim().max(50).default(""),
    topics:z.array(z.string().trim().min(1).max(100)).max(20).default([]),
    outcomes:z.array(z.string().trim().min(1).max(300)).max(20).default([])
})

// First readable problem, e.g. "email: Invalid email address"
function firstError(error){
    const issue=error.issues[0];
    return issue.path.length ? issue.path.join(".")+": "+issue.message : issue.message;
}

module.exports={ signupSchema, signinSchema, courseSchema, firstError }
