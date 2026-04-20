import Question from "../models/Question.js";
import Test from "../models/Test.js";

// Create question
export const createQuestion = async (req, res) => {
  try {
    const { title, type, description, options, correctAnswer, language, starterCode, testCases, teacherId } = req.body;

    const question = new Question({
      title,
      type,
      description,
      teacherId,
      ...(type === "mcq" && { options, correctAnswer }),
      ...(type === "coding" && { language, starterCode, testCases })
    });

    await question.save();
    res.json({ message: "Question created successfully", question });
  } catch (error) {
    res.status(500).json({ message: "Error creating question", error: error.message });
  }
};

// Get teacher's questions
export const getTeacherQuestions = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const questions = await Question.find({ teacherId });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching questions", error: error.message });
  }
};

// Update question
export const updateQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    const updates = req.body;

    const question = await Question.findByIdAndUpdate(questionId, updates, { new: true });
    res.json({ message: "Question updated", question });
  } catch (error) {
    res.status(500).json({ message: "Error updating question", error: error.message });
  }
};

// Delete question
export const deleteQuestion = async (req, res) => {
  try {
    const { questionId } = req.params;
    await Question.findByIdAndDelete(questionId);
    res.json({ message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting question", error: error.message });
  }
};

// Schedule quiz (create test)
export const scheduleQuiz = async (req, res) => {
  try {
    const { title, description, teacherId, questions, duration, scheduledDate, scheduledEndDate, totalMarks } = req.body;

    const test = new Test({
      title,
      description,
      teacherId,
      questions,
      duration,
      scheduledDate,
      scheduledEndDate,
      totalMarks,
      isActive: new Date(scheduledDate) <= new Date()
    });

    await test.save();
    res.json({ message: "Quiz scheduled successfully", test });
  } catch (error) {
    res.status(500).json({ message: "Error scheduling quiz", error: error.message });
  }
};

// Get teacher's tests
export const getTeacherTests = async (req, res) => {
  try {
    const { teacherId } = req.params;
    const tests = await Test.find({ teacherId })
      .populate("questions")
      .sort({ scheduledDate: -1 });
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tests", error: error.message });
  }
};

// Update quiz
export const updateQuiz = async (req, res) => {
  try {
    const { testId } = req.params;
    const updates = req.body;

    const test = await Test.findByIdAndUpdate(testId, updates, { new: true }).populate("questions");
    res.json({ message: "Quiz updated", test });
  } catch (error) {
    res.status(500).json({ message: "Error updating quiz", error: error.message });
  }
};

// Delete quiz
export const deleteQuiz = async (req, res) => {
  try {
    const { testId } = req.params;
    await Test.findByIdAndDelete(testId);
    res.json({ message: "Quiz deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting quiz", error: error.message });
  }
};

// Get quiz results
export const getQuizResults = async (req, res) => {
  try {
    const { testId } = req.params;
    const results = await Test.findById(testId)
      .populate({
        path: "questions"
      });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching results", error: error.message });
  }
};
