import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import "./CreateQuiz.css";

function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [timeLimit, setTimeLimit] = useState(60);
  const navigate = useNavigate();

  const handleCreate = async () => {
    try {
      const res = await API.post("quizzes/create/", {
        title,
        topic,
        time_limit: timeLimit,
      });

      const quizId = res.data.quiz_id;
      alert("Quiz created! Now add questions.");
      navigate(`/admin/add-questions/${quizId}`);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Only teachers can create quizzes");
    }
  };

  return (
    <div className="createquiz-container">
      <div className="createquiz-overlay">
        <div className="createquiz-card">
          <h2 className="createquiz-title">📝 Create a New Quiz</h2>
          <p className="createquiz-subtitle">
            Set up your quiz details before adding questions.
          </p>

          <input
            className="createquiz-input"
            placeholder="Quiz Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            className="createquiz-input"
            placeholder="Topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />

          <input
            className="createquiz-input"
            type="number"
            placeholder="Time Limit (seconds)"
            value={timeLimit}
            onChange={(e) => setTimeLimit(e.target.value)}
          />

          <button className="createquiz-btn" onClick={handleCreate}>
            ➕ Create Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateQuiz;

