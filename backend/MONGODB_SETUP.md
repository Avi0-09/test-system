# MongoDB Integration Guide

## Setup Instructions

### 1. Install MongoDB

**Windows:**
- Download from: https://www.mongodb.com/try/download/community
- Run the installer and follow the setup wizard
- MongoDB will be installed and can be accessed via `mongod` command

**Using MongoDB Atlas (Cloud):**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get your connection string
- Update `.env` file with your connection string

### 2. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Compass** for a GUI to manage databases

### 3. Install Dependencies

Backend dependencies are already installed. Verify:
```bash
cd backend
npm install
```

### 4. Seed Initial Data

Run the seed script to populate the database with test data:
```bash
npm run seed
```

This will create a test titled "Java Basics" with 3 sample questions.

### 5. Start the Backend Server

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Database Structure

### Collections

**Users**
- `_id`: MongoDB ObjectId
- `name`: String
- `email`: String (unique)
- `password`: String
- `role`: String (user/admin)
- `createdAt`: Date

**Tests**
- `_id`: MongoDB ObjectId
- `title`: String
- `questions`: Array of objects
  - `question`: String
  - `options`: Array of strings
  - `answer`: Number (index of correct option)
- `createdAt`: Date

**Results**
- `_id`: MongoDB ObjectId
- `userId`: Reference to User
- `testId`: Reference to Test
- `score`: Number
- `answers`: Array of numbers
- `submittedAt`: Date

## Key Changes Made

1. **Backend Routes** now use MongoDB queries with Mongoose ODM
2. **Error Handling** improved with try-catch blocks
3. **User Authentication** validates against MongoDB instead of in-memory array
4. **Test Submissions** now store in MongoDB with proper relationships
5. **Frontend Updated** to use MongoDB ObjectIds (_id instead of id)

## Environment Variables

`.env` file in backend folder:
```
MONGODB_URI=mongodb://localhost:27017/testsystem
PORT=5000
```

For MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/testsystem
PORT=5000
```
