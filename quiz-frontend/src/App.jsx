import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserHome from "./pages/UserHome";
import QuizList from "./pages/QuizList";
import QuizAttempt from "./pages/QuizAttempt";
import Practice from "./pages/Practice";
import CreateQuiz from "./pages/CreateQuiz";
import AddQuestions from "./pages/AddQuestions";
import Leaderboard from "./pages/Leaderboard";

import TeacherRoute from "./components/TeacherRoute";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherAllResults from "./pages/TeacherAllResults.jsx";
import TeacherMyQuizzes from "./pages/TeacherMyQuizzes.jsx";
import PracticeAttempt from "./pages/PracticeAttempt.jsx";
import PracticeMyQuizzes from "./pages/PracticeMyQuizzes.jsx";
import PracticeReview from "./pages/PracticeReview.jsx";





function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User routes */}
        <Route path="/userhome" element={<UserHome />} />
        <Route path="/quizzes" element={<QuizList />} />
        <Route path="/quiz/:id" element={<QuizAttempt />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/leaderboard/:id" element={<Leaderboard />} />


        <Route path="/practice/my-quizzes" element={<PracticeMyQuizzes />} />
        <Route path="/practice/attempt/:id" element={<PracticeAttempt />} />
        <Route path="/practice/review/:id" element={<PracticeReview />} />


        



        {/* Teacher-only routes */}
        <Route
          path="/admin/create-quiz"
          element={
            <TeacherRoute>
              <CreateQuiz />
            </TeacherRoute>
          }
        />

        <Route
          path="/admin/add-questions/:id"
          element={
            <TeacherRoute>
              <AddQuestions />
            </TeacherRoute>
          }
        />

        <Route
          path="/teacher"
          element={
            <TeacherRoute>
              <TeacherDashboard />
            </TeacherRoute>
          }
        />

        <Route
        path="/teacher/all-results"
        element={
        <TeacherRoute>
          <TeacherAllResults />
          </TeacherRoute>
          }
        />

        <Route
        path="/teacher/my-quizzes"
        element={
        <TeacherRoute>
          <TeacherMyQuizzes />
          </TeacherRoute>
          }
        />


        


      </Routes>
    </div>
  );
}

export default App;
