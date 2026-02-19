import { useLocation, useNavigate } from "react-router-dom";

function PracticeReview() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state || !state.answers) {
    return <p>No review data found.</p>;
  }

  const { answers } = state;

  return (
    <div className="page-center">
      <div style={{ maxWidth: "900px", width: "100%" }}>
        <h2 className="big-title">🔍 Review Answers</h2>

        {answers.map((a, i) => (
          <div key={i} className="quiz-card">
            <h4>Q{i + 1}. {a.question}</h4>

            {["A","B","C","D"].map(letter => {
              const optText = a.options[`option_${letter.toLowerCase()}`];
              const isCorrect = letter === a.correct;
              const isSelected = letter === a.selected;

              return (
                <p
                  key={letter}
                  style={{
                    padding: "8px",
                    borderRadius: "6px",
                    background: isCorrect
                      ? "#bbf7d0"
                      : isSelected
                      ? "#fecaca"
                      : "#f3f4f6",
                    marginBottom: "5px"
                  }}
                >
                  {letter}. {optText}
                  {isCorrect && " ✔"}
                  {isSelected && !isCorrect && " ✖"}
                </p>
              );
            })}
          </div>
        ))}

        <button onClick={() => navigate("/practice/my-quizzes")}>
          📚 Back to My Practice Quizzes
        </button>
      </div>
    </div>
  );
}

export default PracticeReview;
