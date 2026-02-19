import { Navigate } from "react-router-dom";

function TeacherRoute({ children }) {
  const role = localStorage.getItem("role");
  if (role !== "teacher") {
    alert("Only teachers can access this page");
    return <Navigate to="/userhome" />;
  }
  return children;
}

export default TeacherRoute;
