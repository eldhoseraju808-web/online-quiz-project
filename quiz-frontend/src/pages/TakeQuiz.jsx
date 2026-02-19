import { useEffect, useState } from "react";
import API from "../api";

function TakeQuiz() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    API.get("quizzes/all/").then((res) => setQuizzes(res.data));
  }, []);

  return (
    <div className="page-center">
      <div>
        <h2 className="big-title">Available Quizzes</h2>
        {quizzes.map((q) => (
          <div key={q.id} className="quiz-card">
            <h3>{q.title}</h3>
            <p>{q.topic}</p>
            <button onClick={() => alert("Next: load questions")}>Start</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TakeQuiz;
