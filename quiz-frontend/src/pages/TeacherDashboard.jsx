import { useNavigate } from "react-router-dom";
import "./TeacherDashboard.css";

function TeacherDashboard() {
  const navigate = useNavigate();

  return (
    <div className="teacher-container">
      <div className="teacher-overlay">
        <div className="teacher-card">
          <h2 className="teacher-title">👩‍🏫 Teacher Dashboard</h2>
          <p className="teacher-subtitle" style={{ fontFamily: "'Lucida Calligraphy', cursive" }}>
            Manage your quizzes, track results, and guide your students.
          </p>

          <div className="teacher-grid">
            <div className="teacher-box" onClick={() => navigate("/admin/create-quiz")}>
              <span>➕</span>
              <h3>Create Quiz</h3>
              <p>Design new assessment quizzes</p>
            </div>

            <div className="teacher-box" onClick={() => navigate("/teacher/all-results")}>
              <span>📊</span>
              <h3>View Results</h3>
              <p>Check student performance</p>
            </div>

            <div className="teacher-box" onClick={() => navigate("/teacher/my-quizzes")}>
              <span>📚</span>
              <h3>My Quizzes</h3>
              <p>Manage your created quizzes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
