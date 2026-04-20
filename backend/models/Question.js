import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ["mcq", "coding"],
    required: true
  },
  description: String,
  // For MCQ
  options: [String],
  correctAnswer: Number, // index of correct option
  // For Coding
  testCases: [
    {
      input: String,
      output: String
    }
  ],
  language: String, // programming language for coding questions
  starterCode: String,
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Question", questionSchema);
