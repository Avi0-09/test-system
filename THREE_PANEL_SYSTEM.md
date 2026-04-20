# Three-Panel Quiz System

A comprehensive role-based quiz management system with three distinct user panels: Admin, Teacher, and Student.

## System Features

### 👤 Admin Panel
**Permissions:**
- View all users (Students, Teachers, Admins)
- Change user roles dynamically
- Delete users
- View dashboard statistics
- Monitor all quizzes and submissions
- System administration

**Routes:** `/admin`

### 👨‍🏫 Teacher Panel
**Permissions:**
- Create and manage questions (MCQ and Coding types)
- Import bulk questions
- Schedule quizzes
- Manage scheduled quizzes
- View student submissions for their quizzes
- Track quiz results

**Question Types Supported:**
- **MCQ (Multiple Choice Questions):** Traditional multiple-choice questions with options
- **Coding Questions:** With starter code, test cases, and language selection

**Routes:** `/teacher`

### 👨‍🎓 Student Panel
**Permissions:**
- View available quizzes
- Take/Attempt quizzes
- Submit answers with automatic grading (MCQ)
- View personal results and scores
- Track quiz performance

**Routes:** `/student`

---

## Database Structure

### Collections

#### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String,
  role: String ("student", "teacher", "admin"),
  createdAt: Date
}
```

#### Questions
```javascript
{
  _id: ObjectId,
  title: String,
  type: String ("mcq" | "coding"),
  description: String,
  teacherId: ObjectId (ref: User),
  
  // For MCQ
  options: [String],
  correctAnswer: Number,
  
  // For Coding
  language: String,
  starterCode: String,
  testCases: [{ input: String, output: String }],
  
  createdAt: Date
}
```

#### Tests (Quizzes)
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  teacherId: ObjectId (ref: User),
  questions: [ObjectId] (ref: Question),
  duration: Number (minutes),
  scheduledDate: Date,
  scheduledEndDate: Date,
  totalMarks: Number,
  isActive: Boolean,
  createdAt: Date
}
```

#### Results
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  testId: ObjectId (ref: Test),
  answers: [{
    questionId: ObjectId,
    answer: Mixed,
    isCorrect: Boolean,
    marks: Number
  }],
  totalScore: Number,
  totalMarks: Number,
  percentage: Number,
  status: String ("submitted", "graded", "pending"),
  submittedAt: Date,
  gradedAt: Date,
  gradedBy: ObjectId (ref: User)
}
```

---

## API Endpoints

### Authentication
- `POST /register` - Register new user
- `POST /login` - User login

### Student Routes
- `GET /tests` - Get available quizzes
- `GET /tests/:testId` - Get specific quiz with questions
- `POST /submit` - Submit quiz answers
- `GET /results?userId=<id>` - Get student's results
- `GET /results/:resultId` - Get specific result details

### Teacher Routes
- `POST /teacher/questions` - Create question
- `GET /teacher/questions/:teacherId` - Get teacher's questions
- `PUT /teacher/questions/:questionId` - Update question
- `DELETE /teacher/questions/:questionId` - Delete question
- `POST /teacher/quiz` - Schedule new quiz
- `GET /teacher/quiz/:teacherId` - Get teacher's quizzes
- `PUT /teacher/quiz/:testId` - Update quiz
- `DELETE /teacher/quiz/:testId` - Delete quiz
- `GET /teacher/results/:testId` - Get quiz results

### Admin Routes
- `GET /admin/users` - Get all users
- `PUT /admin/users/role` - Change user role
- `DELETE /admin/users/:userId` - Delete user
- `GET /admin/tests` - Get all tests
- `GET /admin/results` - Get all results
- `GET /admin/stats` - Get system statistics

---

## Setup Instructions

### 1. Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 3. Configure Environment

Create `.env` in backend folder:
```
MONGODB_URI=mongodb://localhost:27017/testsystem
PORT=5000
```

### 4. Seed Sample Data

```bash
npm run seed
```

This creates:
- Admin account (admin@test.com / admin123)
- Teacher account (teacher@test.com / teacher123)
- Student account (student@test.com / student123)
- Sample MCQ and Coding questions
- Sample quiz

### 5. Start MongoDB

```bash
mongod
```

### 6. Run Backend

```bash
npm start
```

Server runs on `http://localhost:5000`

### 7. Run Frontend

```bash
cd frontend
npm run dev
```

App runs on `http://localhost:5173`

---

## User Workflow

### Student Workflow
1. Login → Student Panel
2. View Available Quizzes
3. Click "Start Quiz"
4. Answer MCQ questions or write coding solutions
5. Submit Quiz
6. View Results and Scores

### Teacher Workflow
1. Login → Teacher Panel
2. Create Questions (MCQ/Coding)
3. Schedule Quiz with selected questions
4. Monitor quiz submissions
5. View student results

### Admin Workflow
1. Login → Admin Panel
2. View Dashboard Statistics
3. Manage Users (change roles/delete)
4. Monitor all quizzes and results

---

## Features Implemented

✅ Role-based access control
✅ Multiple question types (MCQ, Coding)
✅ Quiz scheduling with dates
✅ Automatic grading for MCQ
✅ Timer-based quiz completion
✅ Student result tracking
✅ Admin dashboard statistics
✅ Teacher question bank management
✅ Protected routes
✅ Responsive UI

---

## File Structure

```
backend/
├── config/
│   └── db.js
├── models/
│   ├── User.js
│   ├── Question.js
│   ├── Test.js
│   └── Result.js
├── routes/
│   ├── auth.js
│   ├── admin.js
│   ├── teacher.js
│   └── test.js
├── server.js
├── seed.js
└── .env

frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── AdminPanel.jsx
│   │   ├── TeacherPanel.jsx
│   │   ├── StudentPanel.jsx
│   │   └── Profile.jsx
│   ├── styles/
│   │   ├── AdminPanel.css
│   │   ├── TeacherPanel.css
│   │   └── StudentPanel.css
│   ├── App.jsx
│   └── main.jsx
```

---

## Testing with Seed Data

After running `npm run seed`, use these credentials:

**Admin:**
- Email: admin@test.com
- Password: admin123

**Teacher:**
- Email: teacher@test.com
- Password: teacher123

**Student:**
- Email: student@test.com
- Password: student123

---

## Future Enhancements

- [ ] Email notifications for quiz scheduling
- [ ] Coding question auto-grading with execution
- [ ] Plagiarism detection
- [ ] Certificate generation
- [ ] Analytics dashboard
- [ ] Proctoring features
- [ ] Mobile application
- [ ] Real-time notifications

