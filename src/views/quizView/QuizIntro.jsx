import React, { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Button, Spinner, Alert } from "react-bootstrap";
import { fetchQuizById } from "../../api/quizApi";
import { useToast } from "../../components/toast/ToastProvider";

export default function QuizIntro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setErrorMessage } = useToast();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await fetchQuizById(id); // requires JWT
        setQuiz(data?.data || null);
      } catch (e) {
        setErrorMessage("Failed to load quiz");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, setErrorMessage]);

  const stats = useMemo(() => {
    if (!quiz?.questions?.length) return { total: 0, easy: 0, medium: 0, hard: 0 };
    const total = quiz.questions.length;
    const easy = quiz.questions.filter(q => q.difficulty === "easy").length;
    const medium = quiz.questions.filter(q => q.difficulty === "medium").length;
    const hard = quiz.questions.filter(q => q.difficulty === "hard").length;
    return { total, easy, medium, hard };
  }, [quiz]);

  if (loading) {
    return (
      <section className="min-vh-100 d-flex align-items-center">
        <Container className="text-center"><Spinner animation="border" /></Container>
      </section>
    );
  }

  if (!quiz) {
    return (
      <section className="min-vh-100 d-flex align-items-center">
        <Container><Alert variant="danger">Quiz not found.</Alert></Container>
      </section>
    );
  }

  return (
    <section className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: "#f5f9fc" }}>
      <Container className="d-flex justify-content-center">
        <Card className="shadow-sm p-4" style={{ maxWidth: 720, borderRadius: "1rem" }}>
          <h3 className="mb-1">{quiz.title}</h3>
          <p className="text-muted mb-3">{quiz.category}</p>

          <p className="mb-3">
            This test evaluates your full-stack knowledge. Only one option per question is correct.
            Make sure to review carefully before submitting.
          </p>

          <ul className="mb-3">
            <li>Total questions: <strong>{stats.total}</strong></li>
            <li>Difficulty mix: easy <strong>{stats.easy}</strong> · medium <strong>{stats.medium}</strong> · hard <strong>{stats.hard}</strong></li>
            <li>Your score will be displayed at the end and saved to your account.</li>
          </ul>

          <div className="d-flex gap-2">
            <Button variant="secondary" onClick={() => navigate("/quizzes")}>Back</Button>
            <Button variant="dark" onClick={() => navigate(`/quiz/${id}`)}>Start the quiz</Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
