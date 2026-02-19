import { useEffect, useState } from "react"
import API from "../api"
import { useParams } from "react-router-dom"

function Leaderboard() {
  const { id } = useParams()
  const [rows, setRows] = useState([])

  useEffect(() => {
    API.get(`quizzes/leaderboard/${id}/`)
      .then((res) => setRows(res.data))
      .catch(() => alert("Failed to load leaderboard"))
  }, [id])

  return (
    <div className="page-center">
      <div style={styles.card}>
        <h2 style={styles.title}>🏆 Leaderboard</h2>

        {rows.length === 0 && (
          <p style={styles.empty}>No attempts yet.</p>
        )}

        {rows.map((r, i) => (
          <div
            key={i}
            style={{
              ...styles.row,
              ...(i === 0 ? styles.firstRow : {})
            }}
          >
            <span>
              <b>{i + 1}.</b> {r.user}
            </span>
            <span style={styles.score}>
              {r.score}/{r.total}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  card: {
    maxWidth: "520px",
    width: "100%",
    background: "#ffffff",
    padding: "28px 26px",
    borderRadius: "16px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
  },

  title: {
    textAlign: "center",
    marginBottom: "24px",
    fontSize: "28px",
    fontWeight: "700",
    color: "#1f2933",
  },

  empty: {
    textAlign: "center",
    color: "#6b7280",
    fontStyle: "italic",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 18px",
    marginBottom: "12px",
    borderRadius: "10px",
    background: "#f3f4f6",
    fontSize: "16px",
    color: "#111827",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  },

  firstRow: {
    background: "linear-gradient(135deg, #facc15, #fde68a)",
    fontWeight: "700",
  },

  score: {
    background: "#2563eb",
    color: "white",
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "600",
  }
}

export default Leaderboard
