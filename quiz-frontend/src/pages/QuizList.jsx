
import "./Quizlist.css";

import { useEffect, useState } from "react"
import API from "../api"
import { useNavigate } from "react-router-dom"

function QuizList() {
  const [quizzes, setQuizzes] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    API.get("quizzes/all/")
      .then((res) => setQuizzes(res.data))
      .catch(() => alert("Failed to load quizzes"))
  }, [])

  return (
    <div className="page-center">
      <div className="quiz-page"> <h3>Available Quizzes</h3>
        <h2 className="big-title">Available Quizzes</h2>

        {/* 🔽 GRID CONTAINER */}
        <div className="quiz-grid">
          {quizzes.map((q) => (
            <div key={q.id} className="quiz-mini-card">
              <h4>{q.title}</h4>
              <p className="muted">Topic: {q.topic}</p>

              <button onClick={() => navigate(`/quiz/${q.id}`)}>
                ▶ Start Quiz
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


export default QuizList
