import { useState } from "react";
import API from "../api";
import { useParams, useNavigate } from "react-router-dom";

function AddQuestions() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");
  const [correct, setCorrect] = useState("");

  const addQuestion = async () => {
    try {
      await API.post(`quizzes/add-question/${id}/`, {
        question_text: question,
        option_a: a,
        option_b: b,
        option_c: c,
        option_d: d,
        correct_option: correct,
      });

      alert("✅ Question added");

      setQuestion("");
      setA("");
      setB("");
      setC("");
      setD("");
      setCorrect("");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("❌ Failed to add question");
    }
  };

  const finishQuiz = () => {
    navigate("/teacher/my-quizzes");
  };

  const styles = {
    container: {
      minHeight: "100vh",
      backgroundImage:
        "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    },
    overlay: {
      minHeight: "100vh",
      background: "rgba(255,255,255,0.88)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    card: {
      background: "white",
      padding: "3rem 3.5rem",
      borderRadius: "16px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
      maxWidth: "520px",
      width: "100%",
      textAlign: "center",
    },
    title: {
      fontSize: "2rem",
      fontWeight: "700",
      color: "#1f2933",
      marginBottom: "10px",
    },
    subtitle: {
      fontSize: "1rem",
      color: "#4b5563",
      marginBottom: "25px",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      marginBottom: "12px",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
      fontSize: "0.95rem",
    },
    select: {
      width: "100%",
      padding: "12px 14px",
      marginBottom: "14px",
      borderRadius: "8px",
      border: "1px solid #d1d5db",
      fontSize: "0.95rem",
    },
    btnPrimary: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "none",
      background: "#2563eb",
      color: "white",
      fontWeight: "600",
      fontSize: "1rem",
      cursor: "pointer",
      marginTop: "10px",
    },
    btnOutline: {
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "2px solid #2563eb",
      background: "transparent",
      color: "#2563eb",
      fontWeight: "600",
      fontSize: "1rem",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <h2 style={styles.title}>➕ Add Question</h2>
          <p style={styles.subtitle}>
            Add questions and options for your quiz
          </p>

          <input
            style={styles.input}
            value={question}
            placeholder="Enter question"
            onChange={(e) => setQuestion(e.target.value)}
          />
          <input
            style={styles.input}
            value={a}
            placeholder="Option A"
            onChange={(e) => setA(e.target.value)}
          />
          <input
            style={styles.input}
            value={b}
            placeholder="Option B"
            onChange={(e) => setB(e.target.value)}
          />
          <input
            style={styles.input}
            value={c}
            placeholder="Option C"
            onChange={(e) => setC(e.target.value)}
          />
          <input
            style={styles.input}
            value={d}
            placeholder="Option D"
            onChange={(e) => setD(e.target.value)}
          />

          <select
            style={styles.select}
            value={correct}
            onChange={(e) => setCorrect(e.target.value)}
          >
            <option value="">Correct Answer</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>

          <button style={styles.btnPrimary} onClick={addQuestion}>
            ➕ Add Another Question
          </button>

          <button style={styles.btnOutline} onClick={finishQuiz}>
            ✅ Finish & Go to My Quizzes
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddQuestions;
