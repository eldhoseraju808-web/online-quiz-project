import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function TeacherMyQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  const loadQuizzes = async () => {
    try {
      const res = await API.get("quizzes/teacher/quizzes/");
      setQuizzes(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load your quizzes");
    }
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const deleteQuiz = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;

    try {
      await API.delete(`quizzes/delete/${id}/`);
      alert("Quiz deleted");
      loadQuizzes();
    } catch (err) {
      console.error(err);
      alert("Failed to delete quiz");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    },
    overlay: {
      minHeight: "100vh",
      background: "rgba(255,255,255,0.9)",
      padding: "40px 20px",
      display: "flex",
      justifyContent: "center",
    },
    wrapper: {
      maxWidth: "1100px",
      width: "100%",
    },
    title: {
      fontSize: "2.3rem",
      fontWeight: "700",
      color: "#1f2933",
      marginBottom: "30px",
      textAlign: "center",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
      gap: "20px",
    },
    card: {
      background: "white",
      borderRadius: "16px",
      padding: "22px 24px",
      boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    },
    cardTitle: {
      fontSize: "1.2rem",
      fontWeight: "700",
      color: "#111827",
      marginBottom: "4px",
    },
    cardText: {
      fontSize: "0.95rem",
      color: "#4b5563",
      marginBottom: "14px",
    },
    btnGroup: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
    },
    btnPrimary: {
      flex: 1,
      padding: "10px 14px",
      borderRadius: "8px",
      border: "none",
      background: "#2563eb",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
    },
    btnSecondary: {
      flex: 1,
      padding: "10px 14px",
      borderRadius: "8px",
      border: "none",
      background: "#10b981",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
    },
    btnDanger: {
      flex: 1,
      padding: "10px 14px",
      borderRadius: "8px",
      border: "none",
      background: "#ef4444",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
    },
    empty: {
      textAlign: "center",
      color: "#6b7280",
      fontSize: "1.05rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.wrapper}>
          <h2 style={styles.title}>📚 My Quizzes</h2>

          {quizzes.length === 0 ? (
            <p style={styles.empty}>No quizzes created yet.</p>
          ) : (
            <div style={styles.grid}>
              {quizzes.map((q) => (
                <div key={q.id} style={styles.card}>
                  <div>
                    <h4 style={styles.cardTitle}>{q.title}</h4>
                    <p style={styles.cardText}>Topic: {q.topic}</p>
                  </div>

                  <div style={styles.btnGroup}>
                    <button
                      style={styles.btnPrimary}
                      onClick={() => navigate(`/admin/add-questions/${q.id}`)}
                    >
                      ➕ Add Questions
                    </button>

                    <button
                      style={styles.btnSecondary}
                      onClick={() => navigate(`/teacher/results/${q.id}`)}
                    >
                      📊 Results
                    </button>

                    <button
                      style={styles.btnDanger}
                      onClick={() => deleteQuiz(q.id)}
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherMyQuizzes;
