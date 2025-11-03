import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./views/auth/Login";
import QuizList from "./views/quizView/QuizList";
import QuizView from "./views/quizView/QuizView";
import QuizIntro from "./views/quizView/QuizIntro";
import ResultView from "./views/result/ResultView";
import Register from "./views/auth/Register";
import LandingHero from "./views/landing/Landing";
import ProtectedRoute from "./routes/ProtectedRoutes";
import "./App.css";


function App() {
  return (
      <BrowserRouter>
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path= "login" element= {<LandingHero
            text="Challenge Your Coding Skills."
            particleCount={80}
            typeSpeed={120}
            loopDelay={2000}
          /> } />
          {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/register" element={<Register />} />
          {/* Public catalogue */}
          <Route path="/quizzes" element={<QuizList />} />
          {/* Protected quiz flow */}
          <Route path="/quiz/:id/intro" element={
            <ProtectedRoute><QuizIntro /></ProtectedRoute>
          } />
          <Route path="/quiz/:id" element={
            <ProtectedRoute> <QuizView /> </ProtectedRoute>
          } />
          <Route path="/test/result" element={
            <ProtectedRoute><ResultView /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
  );
}

export default App;