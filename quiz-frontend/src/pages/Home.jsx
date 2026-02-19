import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-overlay">
        <div className="home-card">
          <h1 className="home-title">Online Quiz & Learning Platform</h1>
          <p
  className="home-subtitle"
  style={{ fontFamily: "'Lucida Calligraphy', cursive" }}
>
  Practice smarter. Assess faster. Improve your skills.
</p>

          <div className="home-buttons">
            <button className="btn-primary" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="btn-outline" onClick={() => navigate("/register")}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
