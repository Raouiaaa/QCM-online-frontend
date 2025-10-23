// import React, { useState } from "react";
// import { Container, Alert } from "react-bootstrap";
// import { QuizProvider, useQuiz } from "../../context/QuizContext";
// import QuestionCard from "../../components/card/QuestionCard";
// import { useAuth } from "../../context/AuthContext";
// import { updateUserScore } from "../../api/userApi";
// import { useNavigate } from "react-router-dom";
// import { useToast } from "../../components/toast/ToastProvider";

// function QuizInner() {
//   const { computeScore, questions, selections } = useQuiz();
//   const { user, updateScore } = useAuth();
//   const navigate = useNavigate();
//   const { setErrorMessage } = useToast();

//   const onSubmit = async () => {
//     // validate all questions answered
//     const unanswered = questions.filter((q) => selections[q.id] === undefined);
//     if (unanswered.length > 0) {
//         setErrorMessage("Please answer all questions before submitting.");
//         return; // stop here
//     }

//     const score = computeScore();
//     // update context + localStorage
//     updateScore(score);

//     // persist to backend if logged in
//     try {
//       if (user?.id != null) {
//         await updateUserScore(user.id, score);
//       }
//     } catch (e) {
//       // non-blocking — show a soft warning if you like
//       console.warn("Failed to persist score:", e?.response?.data || e.message);
//     }

//     // Navigate to result view, pass score + total in location.state
//     navigate("/test/result", { state: { score, total: questions.length } });
//   };

//   return (
//     <Container className="py-4">
//       <h3 className="mb-3">Quiz</h3>
//       <QuestionCard onSubmit={onSubmit} />
//     </Container>
//   );
// }

// export default function QuizView() {
//   return (
//     <section className="min-vh-100 d-flex align-items-start py-4" style={{ backgroundColor: "#f5f9fc" }}>
//       <QuizProvider>
//         <QuizInner />
//       </QuizProvider>
//     </section>
//   );
// }


import React, { useEffect, useMemo, useState } from "react";
import { Container, Card, Button, ProgressBar, Spinner, Alert } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { fetchQuizById, submitResult } from "../../api/quizApi";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/toast/ToastProvider";

export default function QuizView() {
  const { id } = useParams();
  const { user } = useAuth();
  const { setErrorMessage, setSuccessMessage } = useToast();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState(null);
  const [selections, setSelections] = useState({}); // { questionId: optionIndex }
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const questions = quiz?.questions || [];
  const current = questions[index];

  useEffect(() => {
    (async () => {
      try {
        const { data } = await fetchQuizById(id);
        setQuiz(data?.data || null);
      } catch (e) {
        console.error("Failed to fetch quiz:", e?.response?.data || e.message);
        setErrorMessage("Failed to load quiz.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, setErrorMessage]);

  const onPick = (questionId, optionIdx) =>
    setSelections((prev) => ({ ...prev, [questionId]: optionIdx }));

  const progress = useMemo(() => {
    if (!questions.length) return 0;
    const answered = Object.keys(selections).length;
    return Math.round((answered / questions.length) * 100);
  }, [selections, questions.length]);

  const computeScore = () => {
    let score = 0;
    for (const q of questions) {
      const picked = selections[q.id];
      if (typeof picked === "number" && q.options[picked]?.isTrue) score += 1;
    }
    return score;
  };

  const submit = async () => {
    const unanswered = questions.filter((q) => selections[q.id] === undefined);
    if (unanswered.length > 0) {
      setErrorMessage("Please answer all questions before submitting.");
      const firstId = unanswered[0].id;
      const targetIdx = questions.findIndex((q) => q.id === firstId);
      if (targetIdx >= 0) setIndex(targetIdx);
      return;
    }

    const score = computeScore();

    try {
      await submitResult(Number(id), score);
      setSuccessMessage("Result submitted successfully.");
    } catch (e) {
      console.warn("Submit result failed:", e?.response?.data || e.message);
    }

    navigate("/test/result", { state: { score, total: questions.length } });
  };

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
    <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
      <Container>
        <Card className="shadow-sm">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="mb-0">{quiz.title}</h4>
              <small className="text-muted">{quiz.category}</small>
            </div>

            <ProgressBar now={progress} className="mb-3" />

            {/* Question */}
            <div className="mb-2">
              <div className="d-flex justify-content-between mb-2">
                <strong>Question {index + 1} / {questions.length}</strong>
                <span className="text-muted">{current?.difficulty}</span>
              </div>
              <p className="mb-3">{current?.text}</p>

              <div>
                {current?.options?.map((opt, i) => {
                  const picked = selections[current.id] === i;
                  return (
                    <Button
                      key={i}
                      variant={picked ? "dark" : "outline-dark"}
                      className="d-block w-100 text-start mb-2"
                      onClick={() => onPick(current.id, i)}
                    >
                      {opt.description}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Nav */}
            <div className="d-flex justify-content-between mt-3">
              <Button
                variant="secondary"
                disabled={index === 0}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
              >
                Previous
              </Button>

              {index < questions.length - 1 ? (
                <Button
                  variant="primary"
                  onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
                >
                  Next
                </Button>
              ) : (
                <Button variant="success" onClick={submit}>
                  Submit
                </Button>
              )}
            </div>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
}
