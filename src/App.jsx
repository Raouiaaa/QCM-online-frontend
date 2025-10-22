import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./views/login/Login";
import IntroTest from "./views/introTest/IntroTest";
import QuizView from "./views/quizView/QuizView";
import ResultView from "./views/result/ResultView";
import ProtectedRoute from "./routes/ProtectedRoutes";
import "./App.css";


function App() {
  return (
      <BrowserRouter>
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          {/* Protected routes */}
          <Route path="/test/intro" element={
            <ProtectedRoute><IntroTest /></ProtectedRoute> 
          } />
          <Route path="/test/quiz" element={
            <ProtectedRoute><QuizView /></ProtectedRoute>
          } />
          <Route path="/test/result" element={
            <ProtectedRoute><ResultView /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
  );
}

export default App;