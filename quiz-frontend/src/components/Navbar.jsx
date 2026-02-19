import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => navigate("/")}>
        QuizPlatform
      </div>

      <div className="nav-links">
        <Link to="/" className="nav-link">Home</Link>

        {token && (
          <>
            <Link to="/userhome" className="nav-link">Dashboard</Link>
            <Link to="/practice" className="nav-link">Practice</Link>
            <Link to="/teacher" className="nav-link">Teacher</Link>
          </>
        )}

        {!token ? (
          <>
            <Link to="/login" className="btn-nav-outline">Login</Link>
            <Link to="/register" className="btn-nav-primary">Register</Link>
          </>
        ) : (
          <button onClick={logout} className="btn-nav-outline">Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

