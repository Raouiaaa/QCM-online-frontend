// ✨ NEW: src/views/test/ResultView.jsx
import React from "react";
import { Container, Card } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Fire, HandThumbsUp } from "react-bootstrap-icons"; // bootstrap icons

function ResultView() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // score + total passed from QuizView via navigate state
  const score = location.state?.score ?? 0;
  const total = location.state?.total ?? 0;

  const isSuccess = score > 5;

  return (
    <section
      className="min-vh-100 d-flex align-items-center"
      style={{ backgroundColor: "#f5f9fc" }}
    >
      <Container className="d-flex justify-content-center">
        {/* <Card
          className="text-center shadow-sm p-5"
          style={{ maxWidth: "500px", borderRadius: "1rem" }}
        > */}
        <Card className="text-center shadow-sm p-5" style={{ maxWidth: 520, borderRadius: "1rem" }}>
          <h2 className="mb-3">{isSuccess ? `Congrats ${user?.username}!` : `Good try ${user?.username}!`}</h2>

          {/* ICON – centered & animated */}
          <div className="d-flex justify-content-center mb-3">
            {isSuccess ? (
              <Fire size={72} className="fire-anim" />  
            ) : (
              <HandThumbsUp size={72} className="hand-anim" /> 
            )}
          </div>

          <p className="lead mb-4">
            You scored <strong>{score}</strong> out of {total} questions.
          </p>

          <button className="btn btn-dark" onClick={() => navigate("/test/intro")}>
            Try Again
          </button>
        </Card>
      </Container>
    </section>
  );
}

export default ResultView;


