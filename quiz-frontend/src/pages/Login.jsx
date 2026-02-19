import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import "./Auth.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    try {
      const res = await API.post("accounts/login/", { username, password });

      localStorage.setItem("token", res.data.access);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "teacher") navigate("/teacher");
      else navigate("/userhome");
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-overlay">
        <div className="auth-card">
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle" style={{ fontFamily: "'Lucida Calligraphy', cursive" }}>Login to continue your learning journey</p>

          {error && <p className="auth-error" >{error}</p>}

          <input
            className="auth-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="auth-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn-primary full" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
