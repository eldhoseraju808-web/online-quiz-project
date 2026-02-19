import { useEffect, useState } from "react";
import API from "../api";

function TeacherAllResults() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    API.get("quizzes/teacher/results/all/")
      .then((res) => setRows(res.data))
      .catch(() => alert("Failed to load results"));
  }, []);

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1491841550275-ad7854e35ca6')", // 📸 change image if you like
      backgroundSize: "cover",
      backgroundPosition: "center",
    },
    overlay: {
      minHeight: "100vh",
      background: "rgba(255,255,255,0.92)",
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
      padding: "20px 22px",
      boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
      lineHeight: "1.5",
    },
    label: {
      fontWeight: "600",
      color: "#111827",
    },
    value: {
      color: "#374151",
      marginBottom: "6px",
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
          <h2 style={styles.title}>📊 All Students Results</h2>

          {rows.length === 0 ? (
            <p style={styles.empty}>No attempts yet.</p>
          ) : (
            <div style={styles.grid}>
              {rows.map((r, i) => (
                <div key={i} style={styles.card}>
                  <p>
                    <span style={styles.label}>Quiz:</span>{" "}
                    <span style={styles.value}>{r.quiz}</span>
                  </p>
                  <p>
                    <span style={styles.label}>Student:</span>{" "}
                    <span style={styles.value}>{r.student}</span>
                  </p>
                  <p>
                    <span style={styles.label}>Score:</span>{" "}
                    <span style={styles.value}>
                      {r.score} / {r.total}
                    </span>
                  </p>
                  <p>
                    <span style={styles.label}>Rank:</span>{" "}
                    <span style={styles.value}>#{r.rank}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeacherAllResults;
