import React, { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  Button,
  Spinner,
  Alert,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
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
    const easy = quiz.questions.filter((q) => q.difficulty === "easy").length;
    const medium = quiz.questions.filter((q) => q.difficulty === "medium").length;
    const hard = quiz.questions.filter((q) => q.difficulty === "hard").length;
    return { total, easy, medium, hard };
  }, [quiz]);

  if (loading) {
    return (
      <section className="min-vh-100 d-flex align-items-center">
        <Container className="text-center">
          <Spinner animation="border" />
        </Container>
      </section>
    );
  }

  if (!quiz) {
    return (
      <section className="min-vh-100 d-flex align-items-center">
        <Container>
          <Alert variant="danger">Quiz not found.</Alert>
        </Container>
      </section>
    );
  }

  return (
    <section
      className="min-vh-100 d-flex align-items-center"
      style={{ backgroundColor: "#f5f9fc" }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={9} xl={8}>
            <Card className="border-0 shadow-sm rounded-4">
              <Card.Body className="p-4 p-md-5">
                <div
                    // className="p-4 rounded-4 mb-4 text-white"
                    className="rounded-top-4 mb-4"
                    style={{
                      background: "linear-gradient(135deg, #0d6efd 0%, #6610f2 100%)",
                    }}
                  >
                </div>
                <h1 className="display-6 fw-semibold mb-2">{quiz.title}</h1>
                <p className="lead text-muted mb-4">
                  This short test evaluates your <strong>{quiz.category}</strong> fundamentals.
                  Exactly <em>one option is correct</em> per question. Choose carefully — your
                  final score will be shown when you submit.
                </p> 

                {/* Stat badges (like screenshot) */}
                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Badge bg="primary" className="rounded-pill">
                    Total: {stats.total} questions
                  </Badge>
                  <Badge bg="success" className="rounded-pill">
                    Easy: {stats.easy}
                  </Badge>
                  <Badge bg="warning" text="dark" className="rounded-pill">
                    Medium: {stats.medium}
                  </Badge>
                  <Badge bg="danger" className="rounded-pill">
                    Hard: {stats.hard}
                  </Badge>
                </div>

                {/* Rules / bullets */}
                <ul className="mb-4">
                  <li>
                    Each question has <strong>one</strong> correct answer.
                  </li>
                  <li>You can navigate between questions before submitting.</li>
                  <li>
                    Your <strong>score</strong> will show on the results page.
                  </li>
                </ul>

                {/* CTA aligned to the right */}
                <div className="d-flex justify-content-end">
                  <Button
                    size="lg"
                    variant="dark"
                    className="px-4"
                    onClick={() => navigate(`/quiz/${id}`)}
                  >
                    Start the test →
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
