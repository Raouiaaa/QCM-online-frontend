import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { fetchQuizzes } from "../../api/quizApi";
import { useNavigate } from "react-router-dom";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await fetchQuizzes();
        setQuizzes(data?.data || []);
      } catch (e) {
        console.error("Failed to fetch quizzes:", e?.response?.data || e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <section className="min-vh-100 d-flex align-items-center">
        <Container className="text-center">
          <Spinner animation="border" />
        </Container>
      </section>
    );
  }

  return (
    <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
      <Container>
        <h3 className="mb-4">Available Quizzes</h3>
        <Row>
          {quizzes.map((q) => (
            <Col md={6} lg={4} key={q.id} className="mb-3">
              <Card className="h-100 shadow-sm">
                <Card.Body>
                  <Card.Title className="mb-2">{q.title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{q.category}</Card.Subtitle>
                  <Card.Text className="mb-3">
                    {q.questionsCount} questions
                  </Card.Text>
                  <Button variant="dark" onClick={() => navigate(`/quiz/${q.id}/intro`)}>
                    Start
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
