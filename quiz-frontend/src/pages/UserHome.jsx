import { useNavigate } from "react-router-dom"

import "./Home.css";

function UserHome() {
  const navigate = useNavigate()

  return (
    <div className="auth-container userhome-bg">
      <div className="auth-overlay">
        <div className="auth-card">
          <h1 className="auth-title">Welcome Back 👋</h1>
          <p className="auth-subtitle" style={{ fontFamily: "'Lucida Calligraphy', cursive" }}>
            Choose how you’d like to continue your learning journey today.
          </p>

          <button className="auth-btn" onClick={() => navigate("/quizzes")}>
            📘 Take an Assessment Quiz
          </button>

          <button className="auth-btn outline" onClick={() => navigate("/practice")}>
            🧠 Practice Mode (Self Learning)
          </button>
        </div>
      </div>
    </div>
  )
}

export default UserHome
