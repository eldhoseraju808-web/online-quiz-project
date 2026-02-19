import { useEffect, useState } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";

import "./QuizAttempt.css";

function QuizAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const auto = localStorage.getItem("quiz_auto_submitted");
    if (auto === "true") {
      localStorage.removeItem("quiz_auto_submitted");
      navigate("/");
    }
  }, []);

  useEffect(() => {
    API.get(`quizzes/questions/${id}/`)
      .then((res) => {
        setQuestions(res.data.questions);
        setTimeLeft(res.data.time_limit);
      })
      .catch(() => alert("Failed to load questions"));
  }, [id]);

  useEffect(() => {
    if (submitted || timeLeft === null) return;

    if (timeLeft <= 0) {
      submitQuiz(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitted]);

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!submitted) {
        e.preventDefault();
        e.returnValue = "Refreshing will auto-submit your quiz.";
        localStorage.setItem("quiz_auto_submitted", "true");
        return e.returnValue;
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [submitted]);

  const submitQuiz = async (fromRefresh = false) => {
    if (submitted) return;

    let sc = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct_option) sc++;
    });

    setScore(sc);
    setSubmitted(true);

    try {
      await API.post(`quizzes/submit-result/${id}/`, {
        score: sc,
        total: questions.length,
      });
    } catch {}

    if (fromRefresh) {
      localStorage.setItem("quiz_auto_submitted", "true");
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="page-center quiz-bg">
      <div className="quiz-attempt-container">
        <div className="quiz-header">
          <h2 className="big-title">📝 Quiz Attempt</h2>
          {timeLeft !== null && !submitted && (
            <div className="side-timer">
              ⏱ {formatTime(timeLeft)}
              </div>
            )}
        </div>

        {!submitted &&
          questions.map((q, i) => (
            <div key={q.id} className="question-card">
              <p className="question-text">
                <b>{i + 1}.</b> {q.question_text}
              </p>

              {["A", "B", "C", "D"].map((opt) => (
                <label key={opt} className="option-row">
                  <input
                    type="radio"
                    name={`q${q.id}`}
                    checked={answers[q.id] === opt}
                    onChange={() =>
                      setAnswers({ ...answers, [q.id]: opt })
                    }
                  />
                  <span>{q[`option_${opt.toLowerCase()}`]}</span>
                </label>
              ))}
            </div>
          ))}

        {!submitted && (
          <button className="btn-primary w-full" onClick={() => submitQuiz(false)}>
            ✅ Submit Quiz
          </button>
        )}

        {submitted && (
          <div className="result-card">
            <h3>Your Score</h3>
            <h1>{score} / {questions.length}</h1>

            <button
              className="btn-primary"
              onClick={() => navigate(`/leaderboard/${id}`)}
            >
              📊 View Leaderboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuizAttempt;
