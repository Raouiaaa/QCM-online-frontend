import React from "react";
import { Card, Badge, Form, Button } from "react-bootstrap";
import { useQuiz } from "../../context/QuizContext";

function DifficultyBadge({ difficulty }) {
  const map = {
    easy: { bg: "success", text: "Easy" },
    medium: { bg: "warning", text: "Medium" },
    hard: { bg: "danger", text: "Hard" }
  };
  const d = map[difficulty] || map.easy;
  return <Badge bg={d.bg}>{d.text}</Badge>;
}

export default function QuestionCard({ onSubmit }) {
  const { current, selections, selectOption, next, prev, questions, currentIndex } = useQuiz();

  if (!current) return null;

  const selectedIndex = selections[current.id];

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-center mb-2">
          <small className="text-muted">
            Question {currentIndex + 1} / {questions.length}
          </small>
          <DifficultyBadge difficulty={current.difficulty} />
        </div>

        <Card.Title className="mb-3">{current.question}</Card.Title>

        <Form>
          {current.options.map((opt, idx) => (
            <Form.Check
              key={idx}
              type="radio"
              id={`q-${current.id}-opt-${idx}`}
              name={`q-${current.id}`}
              label={opt.description}
              checked={selectedIndex === idx}
              onChange={() => selectOption(current.id, idx)}
              className="mb-2"
            />
          ))}
        </Form>

        <div className="d-flex gap-2 justify-content-between mt-3">
          <Button variant="outline-secondary" onClick={prev} disabled={currentIndex === 0}>
            Previous
          </Button>

          {currentIndex < questions.length - 1 ? (
            <Button variant="dark" onClick={next}>
              Next
            </Button>
          ) : (
            <Button variant="success" onClick={onSubmit}>
              Submit
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
