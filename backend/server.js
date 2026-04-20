import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import { register, login } from "./routes/auth.js";
import { getTests, submitTest, getResults, getTestById, getResultById } from "./routes/test.js";
import * as adminRoutes from "./routes/admin.js";
import * as teacherRoutes from "./routes/teacher.js";

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Auth Routes
app.post("/register", register);
app.post("/login", login);

// Student Routes (Test)
app.get("/tests", getTests);
app.get("/tests/:testId", getTestById);
app.post("/submit", submitTest);
app.get("/results", getResults);
app.get("/results/:resultId", getResultById);

// Teacher Routes
app.post("/teacher/questions", teacherRoutes.createQuestion);
app.get("/teacher/questions/:teacherId", teacherRoutes.getTeacherQuestions);
app.put("/teacher/questions/:questionId", teacherRoutes.updateQuestion);
app.delete("/teacher/questions/:questionId", teacherRoutes.deleteQuestion);

app.post("/teacher/quiz", teacherRoutes.scheduleQuiz);
app.get("/teacher/quiz/:teacherId", teacherRoutes.getTeacherTests);
app.put("/teacher/quiz/:testId", teacherRoutes.updateQuiz);
app.delete("/teacher/quiz/:testId", teacherRoutes.deleteQuiz);
app.get("/teacher/results/:testId", teacherRoutes.getQuizResults);

// Admin Routes
app.get("/admin/users", adminRoutes.getAllUsers);
app.put("/admin/users/role", adminRoutes.changeUserRole);
app.delete("/admin/users/:userId", adminRoutes.deleteUser);

app.get("/admin/tests", adminRoutes.getAllTests);
app.get("/admin/results", adminRoutes.getAllResults);
app.get("/admin/stats", adminRoutes.getDashboardStats);

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
