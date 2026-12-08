// Adds sample courses and fills in missing details on existing ones.
//   node scripts/seedCourses.js            preview only
//   node scripts/seedCourses.js --apply    write to the database in MONGO_URL
// Safe to run again: a course whose title already exists is not added twice.
require("dotenv").config({quiet:true});
const mongoose=require("mongoose");
const { courseModel, adminModel }=require("../db");

const course=(title,description,price,image,category,level,durationHours,topics,outcomes)=>({
    title,description,price,imageURL:"/images/"+image+".jpg",category,level,durationHours,language:"English",topics,outcomes
});

const COURSES=[
    course("Statistics for Data Science","Build the statistical foundation behind every data project, from describing data to testing ideas with confidence.",39,"statistics","data-science","Beginner",18,
        ["Probability","Distributions","Hypothesis testing","Regression"],
        ["Summarise and describe a dataset","Choose the right statistical test","Read and explain a regression result"]),
    course("Machine Learning with Scikit-learn","Train, evaluate and improve machine learning models on real datasets, step by step.",59,"machine-learning","data-science","Intermediate",28,
        ["Scikit-learn","Feature engineering","Model evaluation","Pipelines"],
        ["Build a full training pipeline","Compare models with cross-validation","Spot and reduce overfitting"]),
    course("SQL from Zero to Confident","Write the queries analysts use daily, from simple filters to joins and window functions.",29,"sql","data-analyst","Beginner",14,
        ["Queries","Joins","Aggregations","Window functions"],
        ["Answer business questions with SQL","Join data across several tables","Write readable, efficient queries"]),
    course("Dashboards and Data Storytelling","Turn raw numbers into clear dashboards that help people decide what to do next.",35,"dashboards","data-analyst","Beginner",12,
        ["Power BI","Excel","Chart choice","KPIs"],
        ["Pick the right chart for a question","Design a dashboard people can read quickly","Present findings as a clear story"]),
    course("Cloud Fundamentals on AWS","Understand the core building blocks of the cloud and deploy your first application.",45,"cloud","cloud-engineer","Beginner",20,
        ["EC2","S3","IAM","Networking"],
        ["Choose suitable AWS services","Set up secure access with IAM","Deploy a small web application"]),
    course("Docker and Kubernetes in Practice","Package applications into containers and run them reliably at scale.",55,"docker","cloud-engineer","Intermediate",24,
        ["Docker","Docker Compose","Kubernetes","CI/CD"],
        ["Containerise an application","Run services together with Compose","Deploy and scale on Kubernetes"]),
    course("Building Applications with LLMs","Create useful AI applications with prompts, retrieval and careful evaluation.",65,"llm","ai-engineer","Intermediate",26,
        ["Prompting","RAG","Embeddings","Evaluation"],
        ["Build a question-answering app over documents","Get structured output from a model","Measure and improve answer quality"])
];

// Details for a course you created before these fields existed.
const FILL={
    "Learn Python w me":{imageURL:"/images/python.jpg",category:"data-science",level:"Beginner",durationHours:10,language:"English",
        topics:["Python basics","Loops"],outcomes:["Understand how loops work","Write for and while loops in Python"]}
};

async function main(){
    const apply=process.argv.includes("--apply");
    await mongoose.connect(process.env.MONGO_URL,{serverSelectionTimeoutMS:10000,autoIndex:false,autoCreate:false});
    const owner=await adminModel.findOne().sort({_id:1});
    if(!owner) throw new Error("Create an admin account first: courses need an owner.");

    for(const c of COURSES){
        if(await courseModel.exists({title:c.title})){
            console.log("exists  "+c.title);
            continue;
        }
        if(apply) await courseModel.create({...c,creatorID:owner._id});
        console.log((apply ? "added   " : "would add ")+c.title);
    }
    for(const [title,fill] of Object.entries(FILL)){
        const found=await courseModel.findOne({title});
        if(!found || found.category) continue;
        console.log((apply ? "filled  " : "would fill ")+title+" (old image: "+found.imageURL+")");
        if(apply) await courseModel.updateOne({_id:found._id},{$set:fill});
    }
    if(!apply) console.log("\nPreview only. Run with --apply to write.");
    await mongoose.disconnect();
}
main().catch(function(err){
    console.error("Failed:",err.message);
    process.exit(1);
});
