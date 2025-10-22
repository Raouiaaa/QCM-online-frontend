import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./views/login/Login";
import IntroTest from "./views/introTest/IntroTest";
import QuizView from "./views/quizView/QuizView";
import ResultView from "./views/result/ResultView";
import "./App.css";


function App() {
  return (
      <BrowserRouter>
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/test/intro" element={<IntroTest />} />
          <Route path="/test/quiz" element={<QuizView />} />
          <Route path="/test/result" element={<ResultView />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;