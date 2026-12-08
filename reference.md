

# Project Context: AI-Powered Personalized Learning Platform (MERN)

## Overview

This project started as a MERN course-selling platform and is being
extended into an AI-powered personalized learning platform.

## Current Tech Stack

-   React
-   Node.js
-   Express.js
-   MongoDB + Mongoose
-   JWT Authentication
-   bcrypt
-   REST APIs

## Backend Implemented

-   User/Admin authentication
-   JWT middleware
-   Course CRUD
-   Course purchase
-   MongoDB relationships using ObjectId references
-   Mongoose `populate()` for purchased courses

### Data Models

-   User
-   Admin
-   Course
-   Purchase

Relationships: - Purchase.userID -\> User - Purchase.courseID -\>
Course - Course.creatorID -\> Admin

## Frontend Plan

Pages: - Landing - Login / Signup - Dashboard - Course List - Course
Details - Purchased Courses - Profile - Admin Dashboard - Create/Edit
Course

## AI Vision

Transform the app into a personalized career mentor.

Workflow: 1. User enters career goal. 2. User enters current skills. 3.
AI identifies skill gaps. 4. AI generates a personalized roadmap. 5.
User tracks progress. 6. AI recommends projects/resources. 7. Future: AI
mentor chat and resume analysis.

Example: Goal: Data Scientist Known: Python, OOP, NumPy, Pandas, PyTorch
Missing: Statistics, SQL, Scikit-learn, Feature Engineering, Deployment,
Docker, AWS

## Future Collections

-   Users
-   Courses
-   Purchases
-   Roadmaps
-   Progress
-   Skills
-   Resources
-   Chats

## Resume Highlights (Google XYZ Style)

-   Built a full-stack AI-powered learning platform with 8+ core modules
    by developing a MERN application with JWT authentication and
    scalable REST APIs.
-   Delivered personalized career roadmaps by integrating an LLM that
    analyzes user skills, identifies gaps, and generates milestone-based
    learning plans.
-   Improved learning personalization through dynamic skill-gap analysis
    and progress tracking by designing normalized MongoDB schemas and
    relationships.

## GitHub Description

AI-powered personalized learning platform built with MERN. Generates
adaptive career roadmaps based on users' existing skills, identifies
skill gaps, recommends learning resources, and tracks progress with
secure JWT authentication.

## Recommended GitHub Topics

react, nodejs, express, mongodb, mern, jwt, full-stack, ai, llm,
personalized-learning, roadmap-generator, education, edtech, rest-api,
javascript

## Development Roadmap

1.  Finish MERN platform.
2.  Build polished React UI.
3.  Add profile and career goal forms.
4.  Integrate LLM roadmap generation.
5.  Implement progress tracking.
6.  Add AI mentor chat.
7.  Add resume analyzer.
8.  Deploy (Frontend: Vercel, Backend: Render/Railway, Assets:
    Cloudinary or AWS S3).
