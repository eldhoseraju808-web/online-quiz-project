import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Practice.css";

function Practice() {
  const [topic, setTopic] = useState("");
  const [timeLimit, setTimeLimit] = useState(60);
  const [questions, setQuestions] = useState([]);

  const [qText, setQText] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [correct, setCorrect] = useState("");

  const navigate = useNavigate();

  const addQuestion = () => {
    if (!qText || !a || !b || !c || !d || !correct) {
      return alert("Fill all fields");
    }

    setQuestions([
      ...questions,
      {
        question_text: qText,
        option_a: a,
        option_b: b,
        option_c: c,
        option_d: d,
        correct_option: correct,
      },
    ]);

    setQText(""); setA(""); setB(""); setC(""); setD(""); setCorrect("");
  };

  const submitPractice = async () => {
    try {
      await API.post("quizzes/practice/create/", {
        topic,
        time_limit: timeLimit,
        questions,
      });

      alert("✅ Practice Quiz Saved!");
      navigate("/practice/my-quizzes");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save practice quiz");
    }
  };

  return (
    <div className="practice-bg">
      <div className="practice-overlay">
        <div className="practice-card">
          <h2 className="practice-title">🧠 Create a Practice Quiz</h2>
          <p className="practice-subtitle" style={{ fontFamily: "'Lucida Calligraphy', cursive" }}>
            Build your own quiz to improve your skills and test yourself.
          </p>

          <input placeholder="Quiz Topic" onChange={e => setTopic(e.target.value)} />
          <input type="number" placeholder="Time Limit (seconds)" onChange={e => setTimeLimit(e.target.value)} />

          <hr />

          <input placeholder="Question" value={qText} onChange={e => setQText(e.target.value)} />
          <input placeholder="Option A" value={a} onChange={e => setA(e.target.value)} />
          <input placeholder="Option B" value={b} onChange={e => setB(e.target.value)} />
          <input placeholder="Option C" value={c} onChange={e => setC(e.target.value)} />
          <input placeholder="Option D" value={d} onChange={e => setD(e.target.value)} />

          <select value={correct} onChange={e => setCorrect(e.target.value)}>
            <option value="">Select Correct Answer</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>

          <button className="btn-primary" onClick={addQuestion}>
            ➕ Add Question ({questions.length})
          </button>

          <button className="btn-success" onClick={submitPractice}>
            ✅ Save Practice Quiz
          </button>

          <button
            className="btn-outline"
            onClick={() => navigate("/practice/my-quizzes")}
          >
            📚 Go to My Practice Quizzes
          </button>
        </div>
      </div>
    </div>
  );
}

export default Practice;
