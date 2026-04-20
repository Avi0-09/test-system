import Test from "../models/Test.js";
import Question from "../models/Question.js";
import Result from "../models/Result.js";

// Get available tests for students
export const getTests = async (req, res) => {
  try {
    const tests = await Test.find({ isActive: true })
      .populate("teacherId", "name")
      .populate("questions")
      .select("-answers");
    res.json(tests);
  } catch (error) {
    res.status(500).json({ message: "Error fetching tests", error: error.message });
  }
};

// Get single test with questions
export const getTestById = async (req, res) => {
  try {
    const { testId } = req.params;
    const test = await Test.findById(testId)
      .populate("teacherId", "name")
      .populate("questions");
    
    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    res.json(test);
  } catch (error) {
    res.status(500).json({ message: "Error fetching test", error: error.message });
  }
};

// Submit test answers
export const submitTest = async (req, res) => {
  try {
    const { userId, testId, answers } = req.body;

    // Fetch the test with questions
    const test = await Test.findById(testId).populate("questions");
    if (!test) {
      return res.status(404).json({ message: "Test not found" });
    }

    // Calculate score
    let totalScore = 0;
    let totalMarks = test.totalMarks || 100;
    const marksPerQuestion = totalMarks / test.questions.length;

    const processedAnswers = [];
    
    for (let i = 0; i < answers.length; i++) {
      const answer = answers[i];
      const question = test.questions[i];
      let isCorrect = false;
      let marks = 0;

      if (question.type === "mcq") {
        isCorrect = question.correctAnswer === answer;
        if (isCorrect) {
          marks = marksPerQuestion;
          totalScore += marks;
        }
      } else if (question.type === "coding") {
        // Coding questions need manual grading
        marks = 0;
      }

      processedAnswers.push({
        questionId: question._id,
        answer: answer,
        isCorrect,
        marks
      });
    }

    // Save result
    const result = new Result({
      userId,
      testId,
      answers: processedAnswers,
      totalScore,
      totalMarks,
      percentage: (totalScore / totalMarks) * 100,
      status: "submitted"
    });

    await result.save();
    res.json({ message: "Test submitted", totalScore, totalMarks, resultId: result._id });
  } catch (error) {
    res.status(500).json({ message: "Test submission failed", error: error.message });
  }
};

// Get student's results
export const getResults = async (req, res) => {
  try {
    const { userId } = req.query;
    
    let results;
    if (userId) {
      results = await Result.find({ userId })
        .populate("testId", "title")
        .populate("answers.questionId")
        .sort({ submittedAt: -1 });
    } else {
      results = await Result.find()
        .populate("userId", "name email")
        .populate("testId", "title")
        .sort({ submittedAt: -1 });
    }

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching results", error: error.message });
  }
};

// Get single result
export const getResultById = async (req, res) => {
  try {
    const { resultId } = req.params;
    const result = await Result.findById(resultId)
      .populate("userId", "name email")
      .populate("testId", "title description")
      .populate("answers.questionId");

    if (!result) {
      return res.status(404).json({ message: "Result not found" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching result", error: error.message });
  }
};

