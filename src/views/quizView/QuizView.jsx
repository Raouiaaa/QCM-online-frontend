// ✨ CHANGED: src/views/test/QuizView.jsx
import React, { useState } from "react";
import { Container, Alert } from "react-bootstrap";
import { QuizProvider, useQuiz } from "../../context/QuizContext";
import QuestionCard from "../../components/card/QuestionCard";
import { useAuth } from "../../context/AuthContext";
import { updateUserScore } from "../../api/userApi";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../components/toast/ToastProvider";

function QuizInner() {
  const { computeScore, questions, selections } = useQuiz();
  const { user, updateScore } = useAuth();
  const navigate = useNavigate();
  const { setErrorMessage } = useToast();

  const onSubmit = async () => {
    // validate all questions answered
    const unanswered = questions.filter((q) => selections[q.id] === undefined);
    if (unanswered.length > 0) {
        setErrorMessage("Please answer all questions before submitting.");
        return; // stop here
    }

    const score = computeScore();
    // update context + localStorage
    updateScore(score);

    // persist to backend if logged in
    try {
      if (user?.id != null) {
        await updateUserScore(user.id, score);
      }
    } catch (e) {
      // non-blocking — show a soft warning if you like
      console.warn("Failed to persist score:", e?.response?.data || e.message);
    }

    // Navigate to result view, pass score + total in location.state
    navigate("/test/result", { state: { score, total: questions.length } });
  };

  return (
    <Container className="py-4">
      <h3 className="mb-3">Quiz</h3>
      <QuestionCard onSubmit={onSubmit} />
    </Container>
  );
}

export default function QuizView() {
  return (
    <section className="min-vh-100 d-flex align-items-start py-4" style={{ backgroundColor: "#f5f9fc" }}>
      <QuizProvider>
        <QuizInner />
      </QuizProvider>
    </section>
  );
}

