import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/StudentPanel.css";

function StudentPanel() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("quizzes");
  const [availableQuizzes, setAvailableQuizzes] = useState([]);
  const [myResults, setMyResults] = useState([]);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);
    if (userData) {
      fetchQuizzes();
      fetchResults(userData._id);
    }
  }, []);

  useEffect(() => {
    let timer;
    if (quizStarted && currentQuiz && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [quizStarted, timeLeft, currentQuiz]);

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tests");
      setAvailableQuizzes(res.data);
    } catch (err) {
      console.error("Error fetching quizzes:", err);
    }
  };

  const fetchResults = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5000/results?userId=${userId}`);
      setMyResults(res.data);
    } catch (err) {
      console.error("Error fetching results:", err);
    }
  };

  const handleStartQuiz = async (quizId) => {
    try {
      const res = await axios.get(`http://localhost:5000/tests/${quizId}`);
      setCurrentQuiz(res.data);
      setAnswers(new Array(res.data.questions.length).fill(null));
      setTimeLeft(res.data.duration * 60); // Convert to seconds
      setQuizStarted(true);
    } catch (err) {
      console.error("Error starting quiz:", err);
    }
  };

  const handleAnswerChange = (questionIndex, answer) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = answer;
    setAnswers(newAnswers);
  };

  const handleSubmitQuiz = async () => {
    try {
      if (window.confirm("Are you sure you want to submit?")) {
        const res = await axios.post("http://localhost:5000/submit", {
          userId: user._id,
          testId: currentQuiz._id,
          answers: answers
        });

        alert(`Quiz submitted!\nYour Score: ${res.data.totalScore}/${res.data.totalMarks}`);
        
        setQuizStarted(false);
        setCurrentQuiz(null);
        setAnswers([]);
        fetchResults(user._id);
        fetchQuizzes();
      }
    } catch (err) {
      console.error("Error submitting quiz:", err);
      alert("Error submitting quiz");
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getAttemptedQuizIds = () => {
    return myResults.map(r => r.testId._id || r.testId);
  };

  return (
    <div className="student-panel">
      <h1>Student Dashboard</h1>
      <p>Welcome, {user?.name}</p>

      {!quizStarted ? (
        <>
          <div className="student-nav">
            <button 
              className={activeTab === "quizzes" ? "active" : ""} 
              onClick={() => setActiveTab("quizzes")}
            >
              Available Quizzes
            </button>
            <button 
              className={activeTab === "results" ? "active" : ""} 
              onClick={() => setActiveTab("results")}
            >
              My Results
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
              <h2>Available Quizzes</h2>
              {availableQuizzes.length === 0 ? (
                <p>No quizzes available</p>
              ) : (
                <div className="quizzes-grid">
                  {availableQuizzes.map(quiz => {
                    const isAttempted = getAttemptedQuizIds().includes(quiz._id);
                    return (
                      <div key={quiz._id} className="quiz-card">
                        <h3>{quiz.title}</h3>
                        <p>{quiz.description}</p>
                        <div className="quiz-details">
                          <p><strong>Teacher:</strong> {quiz.teacherId?.name}</p>
                          <p><strong>Duration:</strong> {quiz.duration} minutes</p>
                          <p><strong>Total Marks:</strong> {quiz.totalMarks}</p>
                          <p><strong>Questions:</strong> {quiz.questions?.length || 0}</p>
                          <p><strong>Scheduled:</strong> {new Date(quiz.scheduledDate).toLocaleString()}</p>
                          {isAttempted && <span className="attempted-badge">Attempted</span>}
                        </div>
                        <button 
                          className="btn-primary"
                          onClick={() => handleStartQuiz(quiz._id)}
                          disabled={isAttempted}
                        >
                          {isAttempted ? "Already Attempted" : "Start Quiz"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "results" && (
            <div className="results-section">
              <h2>My Results</h2>
              {myResults.length === 0 ? (
                <p>No results yet</p>
              ) : (
                <div className="results-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Quiz Name</th>
                        <th>Score</th>
                        <th>Percentage</th>
                        <th>Submitted At</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {myResults.map(result => (
                        <tr key={result._id}>
                          <td>{result.testId.title}</td>
                          <td>{result.totalScore}/{result.totalMarks}</td>
                          <td>{result.percentage?.toFixed(2)}%</td>
                          <td>{new Date(result.submittedAt).toLocaleString()}</td>
                          <td>
                            <span className={`status-badge ${result.status}`}>
                              {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="quiz-container">
          <div className="quiz-header">
            <h2>{currentQuiz?.title}</h2>
            <div className={`timer ${timeLeft < 300 ? "warning" : ""}`}>
              Time Left: {formatTime(timeLeft)}
            </div>
          </div>

          <div className="questions-container">
            {currentQuiz?.questions.map((question, idx) => (
              <div key={question._id} className="question-block">
                <div className="question-number">Question {idx + 1}</div>
                <h3>{question.title}</h3>
                <p>{question.description}</p>

                {question.type === "mcq" ? (
                  <div className="mcq-options">
                    {question.options?.map((option, optIdx) => (
                      <label key={optIdx}>
                        <input 
                          type="radio"
                          name={`question-${idx}`}
                          checked={answers[idx] === optIdx}
                          onChange={() => handleAnswerChange(idx, optIdx)}
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className="coding-question">
                    <pre>{question.starterCode}</pre>
                    <textarea 
                      placeholder="Write your code here"
                      value={answers[idx] || ""}
                      onChange={(e) => handleAnswerChange(idx, e.target.value)}
                      rows="10"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="quiz-actions">
            <button className="btn-danger" onClick={() => {
              setQuizStarted(false);
              setCurrentQuiz(null);
              setAnswers([]);
            }}>
              Exit Quiz
            </button>
            <button className="btn-success" onClick={handleSubmitQuiz}>
              Submit Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentPanel;
