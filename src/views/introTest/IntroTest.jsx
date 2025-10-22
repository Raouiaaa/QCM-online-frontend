// src/views/test/IntroTest.jsx
import React from "react";
import { Container, Row, Col, Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import questions from "../../questions"; // your JSON

function IntroTest() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/test/quiz");
  };

  const total = questions.length;
  const easy = questions.filter(q => q.difficulty === "easy").length;
  const medium = questions.filter(q => q.difficulty === "medium").length;
  const hard = questions.filter(q => q.difficulty === "hard").length;

  return (
    <section className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: "#f5f9fc" }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} xl={7}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4 p-lg-5">
                <h2 className="mb-3">Full-Stack Skills Assessment</h2>
                <p className="text-muted mb-4">
                  This short test evaluates your <strong>Full-Stack development</strong> fundamentals to
                  help streamline <strong>IT hiring</strong> decisions. Exactly <em>one option is correct</em> per question.
                  Choose carefully — your final score will be shown when you submit.
                </p>

                <div className="d-flex flex-wrap gap-2 mb-3">
                  <Badge bg="primary">Total: {total} questions</Badge>
                  <Badge bg="success">Easy: {easy}</Badge>
                  <Badge bg="warning" text="dark">Medium: {medium}</Badge>
                  <Badge bg="danger">Hard: {hard}</Badge>
                </div>

                <ul className="mb-4">
                  <li>Each question has <strong>one</strong> correct answer.</li>
                  <li>You can navigate between questions before submitting.</li>
                  <li>Your <strong>score</strong> will show on the results page.</li>
                </ul>

                <div className="d-flex justify-content-end">
                  <Button size="lg" variant="dark" onClick={handleStart}>
                    Start the test ⮕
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

export default IntroTest;
