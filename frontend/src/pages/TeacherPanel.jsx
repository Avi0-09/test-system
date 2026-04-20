import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/TeacherPanel.css";

function TeacherPanel() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("quizzes");
  const [quizzes, setQuizzes] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [showQuizForm, setShowQuizForm] = useState(false);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  
  const [newQuestion, setNewQuestion] = useState({
    title: "",
    type: "mcq",
    description: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    language: "python",
    starterCode: "",
    testCases: [{ input: "", output: "" }]
  });

  const [newQuiz, setNewQuiz] = useState({
    title: "",
    description: "",
    questions: [],
    duration: 60,
    scheduledDate: "",
    totalMarks: 100
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
    if (userData) {
      fetchQuizzes(userData._id);
      fetchQuestions(userData._id);
    }
  }, []);

  const fetchQuizzes = async (teacherId) => {
    try {
      const res = await axios.get(`http://localhost:5000/teacher/quiz/${teacherId}`);
      setQuizzes(res.data);
    } catch (err) {
      console.error("Error fetching quizzes:", err);
    }
  };

  const fetchQuestions = async (teacherId) => {
    try {
      const res = await axios.get(`http://localhost:5000/teacher/questions/${teacherId}`);
      setQuestions(res.data);
    } catch (err) {
      console.error("Error fetching questions:", err);
    }
  };

  const handleAddQuestion = async () => {
    try {
      if (!newQuestion.title) {
        alert("Please enter question title");
        return;
      }

      const questionData = {
        ...newQuestion,
        teacherId: user._id
      };

      const res = await axios.post("http://localhost:5000/teacher/questions", questionData);
      setQuestions([...questions, res.data.question]);
      setNewQuestion({
        title: "",
        type: "mcq",
        description: "",
        options: ["", "", "", ""],
        correctAnswer: 0,
        language: "python",
        starterCode: "",
        testCases: [{ input: "", output: "" }]
      });
      setShowQuestionForm(false);
      alert("Question added successfully");
    } catch (err) {
      console.error("Error adding question:", err);
      alert("Failed to add question");
    }
  };

  const handleScheduleQuiz = async () => {
    try {
      if (!newQuiz.title || !newQuiz.scheduledDate || newQuiz.questions.length === 0) {
        alert("Please fill all fields and select questions");
        return;
      }

      const quizData = {
        ...newQuiz,
        teacherId: user._id,
        scheduledDate: new Date(newQuiz.scheduledDate)
      };

      const res = await axios.post("http://localhost:5000/teacher/quiz", quizData);
      setQuizzes([...quizzes, res.data.test]);
      setNewQuiz({
        title: "",
        description: "",
        questions: [],
        duration: 60,
        scheduledDate: "",
        totalMarks: 100
      });
      setShowQuizForm(false);
      alert("Quiz scheduled successfully");
    } catch (err) {
      console.error("Error scheduling quiz:", err);
      alert("Failed to schedule quiz");
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (window.confirm("Delete this question?")) {
      try {
        await axios.delete(`http://localhost:5000/teacher/questions/${questionId}`);
        setQuestions(questions.filter(q => q._id !== questionId));
        alert("Question deleted");
      } catch (err) {
        console.error("Error deleting question:", err);
      }
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (window.confirm("Delete this quiz?")) {
      try {
        await axios.delete(`http://localhost:5000/teacher/quiz/${quizId}`);
        setQuizzes(quizzes.filter(q => q._id !== quizId));
        alert("Quiz deleted");
      } catch (err) {
        console.error("Error deleting quiz:", err);
      }
    }
  };

  const toggleQuestionSelection = (questionId) => {
    setNewQuiz(prev => ({
      ...prev,
      questions: prev.questions.includes(questionId)
        ? prev.questions.filter(id => id !== questionId)
        : [...prev.questions, questionId]
    }));
  };

  return (
    <div className="teacher-panel">
      <h1>Teacher Dashboard</h1>
      <p>Welcome, {user?.name}</p>

      <div className="teacher-nav">
        <button 
          className={activeTab === "quizzes" ? "active" : ""} 
          onClick={() => setActiveTab("quizzes")}
        >
          My Quizzes
        </button>
        <button 
          className={activeTab === "questions" ? "active" : ""} 
          onClick={() => setActiveTab("questions")}
        >
          My Questions
        </button>
        <button 
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>

      {activeTab === "quizzes" && (
        <div className="quizzes-section">
          <h2>My Quizzes</h2>
          <button className="btn-primary" onClick={() => setShowQuizForm(!showQuizForm)}>
            {showQuizForm ? "Cancel" : "Schedule New Quiz"}
          </button>

          {showQuizForm && (
            <div className="form-card">
              <h3>Schedule Quiz</h3>
              <input 
                placeholder="Quiz Title"
                value={newQuiz.title}
                onChange={(e) => setNewQuiz({...newQuiz, title: e.target.value})}
              />
              <textarea 
                placeholder="Description"
                value={newQuiz.description}
                onChange={(e) => setNewQuiz({...newQuiz, description: e.target.value})}
              />
              <input 
                type="datetime-local"
                value={newQuiz.scheduledDate}
                onChange={(e) => setNewQuiz({...newQuiz, scheduledDate: e.target.value})}
              />
              <input 
                type="number"
                placeholder="Duration (minutes)"
                value={newQuiz.duration}
                onChange={(e) => setNewQuiz({...newQuiz, duration: parseInt(e.target.value)})}
              />
              <input 
                type="number"
                placeholder="Total Marks"
                value={newQuiz.totalMarks}
                onChange={(e) => setNewQuiz({...newQuiz, totalMarks: parseInt(e.target.value)})}
              />

              <h4>Select Questions</h4>
              <div className="questions-select">
                {questions.map(q => (
                  <label key={q._id}>
                    <input 
                      type="checkbox"
                      checked={newQuiz.questions.includes(q._id)}
                      onChange={() => toggleQuestionSelection(q._id)}
                    />
                    {q.title} ({q.type.toUpperCase()})
                  </label>
                ))}
              </div>

              <button className="btn-success" onClick={handleScheduleQuiz}>
                Schedule Quiz
              </button>
            </div>
          )}

          <div className="quizzes-list">
            {quizzes.map(quiz => (
              <div key={quiz._id} className="quiz-card">
                <h3>{quiz.title}</h3>
                <p>{quiz.description}</p>
                <p>
                  <strong>Scheduled:</strong> {new Date(quiz.scheduledDate).toLocaleString()}
                </p>
                <p>
                  <strong>Questions:</strong> {quiz.questions?.length || 0}
                </p>
                <p>
                  <strong>Total Marks:</strong> {quiz.totalMarks}
                </p>
                <div className="quiz-actions">
                  <button 
                    className="btn-danger"
                    onClick={() => handleDeleteQuiz(quiz._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "questions" && (
        <div className="questions-section">
          <h2>My Questions</h2>
          <button className="btn-primary" onClick={() => setShowQuestionForm(!showQuestionForm)}>
            {showQuestionForm ? "Cancel" : "Import New Question"}
          </button>

          {showQuestionForm && (
            <div className="form-card">
              <h3>Add Question</h3>
              <input 
                placeholder="Question Title"
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({...newQuestion, title: e.target.value})}
              />
              
              <select 
                value={newQuestion.type}
                onChange={(e) => setNewQuestion({...newQuestion, type: e.target.value})}
              >
                <option value="mcq">Multiple Choice Question</option>
                <option value="coding">Coding Question</option>
              </select>

              <textarea 
                placeholder="Question Description"
                value={newQuestion.description}
                onChange={(e) => setNewQuestion({...newQuestion, description: e.target.value})}
              />

              {newQuestion.type === "mcq" ? (
                <>
                  <h4>Options</h4>
                  {newQuestion.options.map((opt, idx) => (
                    <input 
                      key={idx}
                      placeholder={`Option ${idx + 1}`}
                      value={opt}
                      onChange={(e) => {
                        const newOpts = [...newQuestion.options];
                        newOpts[idx] = e.target.value;
                        setNewQuestion({...newQuestion, options: newOpts});
                      }}
                    />
                  ))}
                  <label>
                    Correct Answer:
                    <select 
                      value={newQuestion.correctAnswer}
                      onChange={(e) => setNewQuestion({...newQuestion, correctAnswer: parseInt(e.target.value)})}
                    >
                      {newQuestion.options.map((_, idx) => (
                        <option key={idx} value={idx}>Option {idx + 1}</option>
                      ))}
                    </select>
                  </label>
                </>
              ) : (
                <>
                  <select 
                    value={newQuestion.language}
                    onChange={(e) => setNewQuestion({...newQuestion, language: e.target.value})}
                  >
                    <option value="python">Python</option>
                    <option value="javascript">JavaScript</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                  </select>
                  <textarea 
                    placeholder="Starter Code"
                    value={newQuestion.starterCode}
                    onChange={(e) => setNewQuestion({...newQuestion, starterCode: e.target.value})}
                  />
                  <h4>Test Cases</h4>
                  {newQuestion.testCases.map((tc, idx) => (
                    <div key={idx} className="test-case">
                      <input 
                        placeholder="Input"
                        value={tc.input}
                        onChange={(e) => {
                          const newTc = [...newQuestion.testCases];
                          newTc[idx].input = e.target.value;
                          setNewQuestion({...newQuestion, testCases: newTc});
                        }}
                      />
                      <input 
                        placeholder="Expected Output"
                        value={tc.output}
                        onChange={(e) => {
                          const newTc = [...newQuestion.testCases];
                          newTc[idx].output = e.target.value;
                          setNewQuestion({...newQuestion, testCases: newTc});
                        }}
                      />
                    </div>
                  ))}
                </>
              )}

              <button className="btn-success" onClick={handleAddQuestion}>
                Add Question
              </button>
            </div>
          )}

          <div className="questions-list">
            {questions.map(q => (
              <div key={q._id} className="question-card">
                <div className="question-header">
                  <h3>{q.title}</h3>
                  <span className={`type-badge ${q.type}`}>{q.type.toUpperCase()}</span>
                </div>
                <p>{q.description}</p>
                {q.type === "mcq" && (
                  <div className="options">
                    {q.options?.map((opt, idx) => (
                      <p key={idx} className={idx === q.correctAnswer ? "correct" : ""}>
                        {String.fromCharCode(65 + idx)}) {opt}
                      </p>
                    ))}
                  </div>
                )}
                <button 
                  className="btn-danger"
                  onClick={() => handleDeleteQuestion(q._id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default TeacherPanel;
