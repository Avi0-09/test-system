import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";
import Test from "./models/Test.js";
import Question from "./models/Question.js";

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Test.deleteMany({});
    await Question.deleteMany({});

    // Create test users
    const users = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@test.com",
        password: "admin123",
        role: "admin"
      },
      {
        name: "Teacher User",
        email: "teacher@test.com",
        password: "teacher123",
        role: "teacher"
      },
      {
        name: "Student User",
        email: "student@test.com",
        password: "student123",
        role: "student"
      }
    ]);

    console.log("✓ Test users created");

    // Get teacher ID
    const teacher = users.find(u => u.role === "teacher");

    // Create sample questions
    const questions = await Question.insertMany([
      {
        title: "What is JVM?",
        type: "mcq",
        description: "Java Virtual Machine question",
        options: ["Java VM", "Virtual Machine", "Compiler", "None"],
        correctAnswer: 0,
        teacherId: teacher._id
      },
      {
        title: "Which keyword is used to create a class?",
        type: "mcq",
        description: "Basic Java keyword question",
        options: ["class", "Class", "CLASS", "clazz"],
        correctAnswer: 0,
        teacherId: teacher._id
      },
      {
        title: "What is the default value of a boolean variable?",
        type: "mcq",
        description: "Java primitive type question",
        options: ["true", "false", "null", "0"],
        correctAnswer: 1,
        teacherId: teacher._id
      },
      {
        title: "Write a Python function to add two numbers",
        type: "coding",
        description: "Write a simple function that takes two numbers and returns their sum",
        language: "python",
        starterCode: "def add_numbers(a, b):\n    # Write your code here\n    pass",
        testCases: [
          { input: "5, 3", output: "8" },
          { input: "10, 20", output: "30" }
        ],
        teacherId: teacher._id
      }
    ]);

    console.log("✓ Sample questions created");

    // Create test quiz
    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + 1); // Tomorrow

    const test = new Test({
      title: "Java Basics Quiz",
      description: "A comprehensive quiz on Java fundamentals",
      teacherId: teacher._id,
      questions: questions.slice(0, 3).map(q => q._id),
      duration: 30,
      scheduledDate: scheduledDate,
      totalMarks: 100,
      isActive: true
    });

    await test.save();
    console.log("✓ Sample quiz created");

    console.log("\n✅ Seed data successfully created!");
    console.log("\nTest Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Admin:");
    console.log("  Email: admin@test.com");
    console.log("  Password: admin123");
    console.log("\nTeacher:");
    console.log("  Email: teacher@test.com");
    console.log("  Password: teacher123");
    console.log("\nStudent:");
    console.log("  Email: student@test.com");
    console.log("  Password: student123");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();

