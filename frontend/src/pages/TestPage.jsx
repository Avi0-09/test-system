import axios from "axios";
import { useEffect, useState } from "react";

function TestPage() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentTest, setCurrentTest] = useState(null);

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await axios.get("http://localhost:5000/tests");
        if (res.data.length > 0) {
          setCurrentTest(res.data[0]);
          setQuestions(res.data[0].questions);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchTests();
  }, []);

  const handleOption = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      const res = await axios.post(
        "http://localhost:5000/submit",
        {
          userId: user._id,
          testId: currentTest._id,
          answers: answers
        }
      );

      alert(`Your Score: ${res.data.score}`);
      localStorage.setItem("lastResult", JSON.stringify(res.data));
    } catch (err) {
      console.log(err);
      alert("Error submitting test");
    }
  };

  return (
    <div>
      <h2>Test Page</h2>

      {questions.length === 0 ? (
        <p>Loading test...</p>
      ) : (
        <>
          {questions.map((q, index) => (
            <div key={index}>
              <h4>{q.question}</h4>

              {q.options.map((opt, i) => (
                <div key={i}>
                  <input
                    type="radio"
                    name={`q${index}`}
                    onChange={() => handleOption(index, i)}
                  />
                  {opt}
                </div>
              ))}
            </div>
          ))}

          <button onClick={handleSubmit}>Submit Test</button>
        </>
      )}
    </div>
  );
}

export default TestPage;
