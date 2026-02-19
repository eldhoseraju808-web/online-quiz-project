import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api";

function PracticeAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [time, setTime] = useState(0);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    API.get(`quizzes/practice/questions/${id}/`)
      .then(res => {
        setQuiz(res.data);
        setTime(res.data.time_limit);
      })
      .catch(() => alert("Failed to load practice quiz"));
  }, [id]);

  useEffect(() => {
    if (!finished && time > 0) {
      const timer = setTimeout(() => setTime(t => t - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (time === 0 && quiz) setFinished(true);
  }, [time, finished, quiz]);

  if (!quiz) return <p style={{ textAlign: "center" }}>Loading...</p>;

  const q = quiz.questions[index];

  const answer = (opt) => {
    setAnswers(prev => [...prev, {
      question: q.question_text,
      selected: opt,
      correct: q.correct_option,
      options: q
    }]);

    if (opt === q.correct_option) setScore(s => s + 1);

    if (index + 1 < quiz.questions.length) {
      setIndex(i => i + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={styles.title}>🎉 Practice Finished</h2>
          <p><b>Topic:</b> {quiz.topic}</p>
          <p><b>Score:</b> {score} / {quiz.questions.length}</p>

          <div style={styles.btnRow}>
            <button style={styles.primaryBtn} onClick={() => navigate("/practice")}>➕ New Practice</button>
            <button style={styles.outlineBtn} onClick={() => navigate("/practice/my-quizzes")}>📚 My Quizzes</button>
            <button style={styles.secondaryBtn} onClick={() => navigate(`/practice/review/${id}`, { state: { answers } })}>
              🔍 Review
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.timer}>⏱ {time}s</div>

        <h2 style={styles.title}>{quiz.topic}</h2>
        <h4 style={styles.question}>Q{index + 1}. {q.question_text}</h4>

        <div style={styles.optionsGrid}>
          <button style={styles.optionBtn} onClick={() => answer("A")}>{q.option_a}</button>
          <button style={styles.optionBtn} onClick={() => answer("B")}>{q.option_b}</button>
          <button style={styles.optionBtn} onClick={() => answer("C")}>{q.option_c}</button>
          <button style={styles.optionBtn} onClick={() => answer("D")}>{q.option_d}</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "grey",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },
  card: {
    background: "white",
    width: "100%",
    maxWidth: "600px",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
    position: "relative"
  },
  title: {
    textAlign: "center",
    marginBottom: "15px",
    color: "#1f2933"
  },
  timer: {
    position: "absolute",
    top: "15px",
    right: "20px",
    fontWeight: "600",
    color: "#dc2626"
  },
  question: {
    marginBottom: "20px",
    color: "#374151"
  },
  optionsGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px"
  },
  optionBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #c7d2fe",
    background: "#eef2ff",
    cursor: "pointer",
    fontWeight: "500"
  },
  btnRow: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    justifyContent: "center",
    flexWrap: "wrap"
  },
  primaryBtn: {
    background: "#2563eb",
    color: "white",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer"
  },
  outlineBtn: {
    background: "white",
    border: "2px solid #2563eb",
    color: "#2563eb",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },
  secondaryBtn: {
    background: "#10b981",
    color: "white",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer"
  }
};

export default PracticeAttempt;
