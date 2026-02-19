import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./PracticeMyQuizzes.css";

function PracticeMyQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("quizzes/practice/my-quizzes/")
      .then(res => setQuizzes(res.data))
      .catch(() => alert("Failed to load practice quizzes"));
  }, []);

  const deleteQuiz = (id) => {
    if (!window.confirm("Are you sure you want to delete this practice quiz?")) return;

    API.delete(`quizzes/practice/delete/${id}/`)
      .then(() => {
        setQuizzes(prev => prev.filter(q => q.id !== id));
      })
      .catch(() => alert("Failed to delete quiz"));
  };

  return (
    <div className="pmq-bg">
      <div className="pmq-overlay">
        <div className="pmq-container">
          <h2 className="pmq-title">📚 My Practice Quizzes</h2>

          <div className="pmq-grid">
            {quizzes.map(q => (
              <div key={q.id} className="pmq-card">
                <h3>{q.topic}</h3>
                <p>⏱ {q.time_limit}s · ❓ {q.questions_count} questions</p>

                <div className="pmq-actions">
                  <button
                    className="pmq-btn primary"
                    onClick={() => navigate(`/practice/attempt/${q.id}`)}
                  >
                    ▶ Attempt
                  </button>

                  <button
                    className="pmq-btn danger"
                    onClick={() => deleteQuiz(q.id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default PracticeMyQuizzes;
