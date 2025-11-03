// import React, { useEffect, useMemo, useState } from "react";
// import {
//   Container,
//   Card,
//   Button,
//   ProgressBar,
//   Spinner,
//   Alert,
//   Row,
//   Col,
// } from "react-bootstrap";
// import { useParams, useNavigate } from "react-router-dom";
// import { fetchQuizById, submitResult } from "../../api/quizApi";
// import { useAuth } from "../../context/AuthContext";
// import { useToast } from "../../components/toast/ToastProvider";

// export default function QuizView() {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const { setErrorMessage, setSuccessMessage } = useToast();
//   const navigate = useNavigate();

//   const [quiz, setQuiz] = useState(null);
//   const [selections, setSelections] = useState({}); // { questionId: optionIndex }
//   const [index, setIndex] = useState(0);
//   const [loading, setLoading] = useState(true);

//   const questions = quiz?.questions || [];
//   const current = questions[index];

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await fetchQuizById(id);
//         setQuiz(data?.data || null);
//       } catch (e) {
//         console.error("Failed to fetch quiz:", e?.response?.data || e.message);
//         setErrorMessage("Failed to load quiz.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [id, setErrorMessage]);

//   const onPick = (questionId, optionIdx) =>
//     setSelections((prev) => ({ ...prev, [questionId]: optionIdx }));

//   const progress = useMemo(() => {
//     if (!questions.length) return 0;
//     const answered = Object.keys(selections).length;
//     return Math.round((answered / questions.length) * 100);
//   }, [selections, questions.length]);

//   const computeScore = () => {
//     let score = 0;
//     for (const q of questions) {
//       const picked = selections[q.id];
//       if (typeof picked === "number" && q.options[picked]?.isTrue) score += 1;
//     }
//     return score;
//   };

//   const submit = async () => {
//     const unanswered = questions.filter((q) => selections[q.id] === undefined);
//     if (unanswered.length > 0) {
//       setErrorMessage("Please answer all questions before submitting.");
//       const firstId = unanswered[0].id;
//       const targetIdx = questions.findIndex((q) => q.id === firstId);
//       if (targetIdx >= 0) setIndex(targetIdx);
//       return;
//     }

//     const score = computeScore();

//     try {
//       await submitResult(Number(id), score);
//       setSuccessMessage("Result submitted successfully.");
//     } catch (e) {
//       console.warn("Submit result failed:", e?.response?.data || e.message);
//     }

//     navigate("/test/result", { state: { score, total: questions.length } });
//   };

//   if (loading) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container className="text-center">
//           <Spinner animation="border" />
//         </Container>
//       </section>
//     );
//   }

//   if (!quiz) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container>
//           <Alert variant="danger">Quiz not found.</Alert>
//         </Container>
//       </section>
//     );
//   }

//   return (
//     <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
//       <Container>
//         <Row className="justify-content-center">
//           <Col lg={10} xl={9}>
//             <Card className="border-0 shadow-sm rounded-3">
//               <Card.Header className="bg-white border-0 pt-4 px-4">
//                 <div className="d-flex justify-content-between align-items-start">
//                   <div>
//                     <h4 className="mb-1">{quiz.title}</h4>
//                     <small className="text-muted">{quiz.category}</small>
//                   </div>
//                   <span className="badge bg-light text-dark border">{progress}%</span>
//                 </div>
//                 <div className="mt-3">
//                   <ProgressBar now={progress} />
//                 </div>
//               </Card.Header>

//               <Card.Body className="px-4 pb-4">
//                 {/* Question */}
//                 <div className="mb-2">
//                   <div className="d-flex justify-content-between mb-2">
//                     <strong>
//                       Question {index + 1} / {questions.length}
//                     </strong>
//                     <span className="text-muted text-capitalize">{current?.difficulty}</span>
//                   </div>
//                   <p className="mb-3">{current?.text}</p>

//                   <div>
//                     {current?.options?.map((opt, i) => {
//                       const picked = selections[current.id] === i;
//                       return (
//                         <Button
//                           key={i}
//                           variant={picked ? "dark" : "outline-dark"}
//                           className="d-block w-100 text-start mb-2"
//                           onClick={() => onPick(current.id, i)}
//                         >
//                           {opt.description}
//                         </Button>
//                       );
//                     })}
//                   </div>
//                 </div>

//                 {/* Nav */}
//                 <div className="d-flex justify-content-between mt-3">
//                   <Button
//                     variant="outline-secondary"
//                     disabled={index === 0}
//                     onClick={() => setIndex((i) => Math.max(0, i - 1))}
//                   >
//                     Previous
//                   </Button>

//                   {index < questions.length - 1 ? (
//                     <Button
//                       variant="primary"
//                       onClick={() =>
//                         setIndex((i) => Math.min(questions.length - 1, i + 1))
//                       }
//                     >
//                       Next
//                     </Button>
//                   ) : (
//                     <Button variant="success" onClick={submit}>
//                       Submit
//                     </Button>
//                   )}
//                 </div>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// }



// src/views/quizzes/QuizView.jsx
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import {
//   Container,
//   Card,
//   Button,
//   ProgressBar,
//   Spinner,
//   Alert,
//   Row,
//   Col,
//   Badge,
//   ListGroup,
//   Form,
// } from "react-bootstrap";
// import { useParams, useNavigate } from "react-router-dom";
// import { fetchQuizById, submitResult } from "../../api/quizApi";
// import { useAuth } from "../../context/AuthContext";
// import { useToast } from "../../components/toast/ToastProvider";

// export default function QuizView() {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const { setErrorMessage, setSuccessMessage } = useToast();
//   const navigate = useNavigate();

//   const [quiz, setQuiz] = useState(null);
//   const [selections, setSelections] = useState({}); // { questionId: optionIndex }
//   const [index, setIndex] = useState(0);
//   const [loading, setLoading] = useState(true);

//   const questions = quiz?.questions || [];
//   const current = questions[index];
//   const listRef = useRef(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await fetchQuizById(id);
//         setQuiz(data?.data || null);
//       } catch (e) {
//         console.error("Failed to fetch quiz:", e?.response?.data || e.message);
//         setErrorMessage("Failed to load quiz.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [id, setErrorMessage]);

//   // Smooth scroll to top and focus the options on question change
//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//     // focus first option for a11y
//     const firstBtn = listRef.current?.querySelector("button, input");
//     firstBtn?.focus({ preventScroll: true });
//   }, [index]);

//   const onPick = (questionId, optionIdx) =>
//     setSelections((prev) => ({ ...prev, [questionId]: optionIdx }));

//   const progress = useMemo(() => {
//     if (!questions.length) return 0;
//     const answered = Object.keys(selections).length;
//     return Math.round((answered / questions.length) * 100);
//   }, [selections, questions.length]);

//   const computeScore = () => {
//     let score = 0;
//     for (const q of questions) {
//       const picked = selections[q.id];
//       if (typeof picked === "number" && q.options[picked]?.isTrue) score += 1;
//     }
//     return score;
//   };

//   const goPrev = () => setIndex((i) => Math.max(0, i - 1));
//   const goNext = () =>
//     setIndex((i) => Math.min(questions.length - 1, i + 1));

//   const submit = async () => {
//     const unanswered = questions.filter((q) => selections[q.id] === undefined);
//     if (unanswered.length > 0) {
//       setErrorMessage("Please answer all questions before submitting.");
//       const firstId = unanswered[0].id;
//       const targetIdx = questions.findIndex((q) => q.id === firstId);
//       if (targetIdx >= 0) setIndex(targetIdx);
//       return;
//     }

//     const score = computeScore();

//     try {
//       await submitResult(Number(id), score);
//       setSuccessMessage("Result submitted successfully.");
//     } catch (e) {
//       console.warn("Submit result failed:", e?.response?.data || e.message);
//     }

//     navigate("/test/result", { state: { score, total: questions.length } });
//   };

//   // Keyboard shortcuts: ↑/↓ to move selection, Enter to confirm (Next/Submit)
//   const handleKeyDown = (e) => {
//     if (!current) return;
//     const picked = selections[current.id] ?? -1;
//     if (e.key === "ArrowDown") {
//       e.preventDefault();
//       const next = Math.min((picked < 0 ? 0 : picked + 1), current.options.length - 1);
//       onPick(current.id, next);
//     }
//     if (e.key === "ArrowUp") {
//       e.preventDefault();
//       const prev = Math.max((picked < 0 ? 0 : picked - 1), 0);
//       onPick(current.id, prev);
//     }
//     if (e.key === "Enter") {
//       e.preventDefault();
//       if (index < questions.length - 1) goNext();
//       else submit();
//     }
//   };

//   if (loading) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container className="text-center">
//           <Spinner animation="border" />
//         </Container>
//       </section>
//     );
//   }

//   if (!quiz) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container>
//           <Alert variant="danger">Quiz not found.</Alert>
//         </Container>
//       </section>
//     );
//   }

//   const pickedIdx = selections[current?.id];

//   return (
//     <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
//       <Container>
//         <Row className="justify-content-center">
//           <Col lg={10} xl={9}>
//             <Card className="border-0 shadow-sm rounded-4">
//               {/* Header */}
//               <Card.Header className="bg-white border-0 sticky-top rounded-top-4" style={{ top: 0, zIndex: 2 }}>
//                 <div className="pt-4 px-4 px-md-5">
//                   <div className="d-flex justify-content-between align-items-start gap-3">
//                     <div>
//                       <h4 className="mb-1">{quiz.title}</h4>
//                       <Badge bg="light" text="dark" className="border">
//                         {quiz.category}
//                       </Badge>
//                     </div>
//                     <Badge bg="secondary" className="opacity-75">{progress}%</Badge>
//                   </div>
//                   <div className="mt-3">
//                     <ProgressBar now={progress} />
//                   </div>
//                 </div>
//               </Card.Header>

//               {/* Body */}
//               <Card.Body className="px-4 px-md-5 pb-4" onKeyDown={handleKeyDown}>
//                 {/* Question meta */}
//                 <div className="d-flex justify-content-between align-items-center mb-2">
//                   <strong>
//                     Question {index + 1} / {questions.length}
//                   </strong>
//                   <span className="text-muted text-capitalize">
//                     {current?.difficulty}
//                   </span>
//                 </div>

//                 {/* Statement */}
//                 <p className="mb-3">{current?.text}</p>

//                 {/* Options */}
//                 <ListGroup ref={listRef} className="mb-3">
//                   {current?.options?.map((opt, i) => {
//                     const selected = pickedIdx === i;
//                     return (
//                       <ListGroup.Item
//                         key={i}
//                         action
//                         onClick={() => onPick(current.id, i)}
//                         className={`py-3 d-flex align-items-start gap-2 ${selected ? "border-primary" : ""}`}
//                         style={{ cursor: "pointer" }}
//                       >
//                         <Form.Check
//                           type="radio"
//                           name={`q-${current.id}`}
//                           checked={selected}
//                           onChange={() => onPick(current.id, i)}
//                           className="me-2 mt-1"
//                         />
//                         <span>{opt.description}</span>
//                       </ListGroup.Item>
//                     );
//                   })}
//                 </ListGroup>

//                 {/* Nav */}
//                 <div className="d-flex justify-content-between">
//                   <Button
//                     variant="outline-secondary"
//                     disabled={index === 0}
//                     onClick={goPrev}
//                   >
//                     Previous
//                   </Button>

//                   {index < questions.length - 1 ? (
//                     <Button
//                       variant="primary"
//                       onClick={goNext}
//                       disabled={pickedIdx === undefined} // require answer before next
//                     >
//                       Next
//                     </Button>
//                   ) : (
//                     <Button variant="success" onClick={submit} disabled={pickedIdx === undefined}>
//                       Submit
//                     </Button>
//                   )}
//                 </div>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// }



// ------------------------------------------------------------------



// // src/views/quizzes/QuizView.jsx
// import React, { useEffect, useMemo, useState, useRef } from "react";
// import {
//   Container,
//   Card,
//   Button,
//   ProgressBar,
//   Spinner,
//   Alert,
//   Row,
//   Col,
// } from "react-bootstrap";
// import { useParams, useNavigate } from "react-router-dom";
// import { fetchQuizById, submitResult } from "../../api/quizApi";
// import { useAuth } from "../../context/AuthContext";
// import { useToast } from "../../components/toast/ToastProvider";


// export default function QuizView() {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const { setErrorMessage, setSuccessMessage } = useToast();
//   const navigate = useNavigate();

//   const [quiz, setQuiz] = useState(null);
//   const [selections, setSelections] = useState({}); // { questionId: optionIndex }
//   const [index, setIndex] = useState(0);
//   const [loading, setLoading] = useState(true);

//   // per-question reveal state
//   const [revealed, setRevealed] = useState(false);
//   const listRef = useRef(null);

//   const questions = quiz?.questions || [];
//   const current = questions[index];

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await fetchQuizById(id);
//         setQuiz(data?.data || null);
//       } catch (e) {
//         console.error("Failed to fetch quiz:", e?.response?.data || e.message);
//         setErrorMessage("Failed to load quiz.");
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [id, setErrorMessage]);

//   // Reset reveal when question changes
//   useEffect(() => {
//     setRevealed(false);
//     // focus first button for a11y
//     const firstBtn = listRef.current?.querySelector("button");
//     firstBtn?.focus({ preventScroll: true });
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [index]);

//   const onPick = (questionId, optionIdx) => {
//     if (revealed) return; // lock after reveal
//     setSelections((prev) => ({ ...prev, [questionId]: optionIdx }));
//     setRevealed(true);
//   };

//   const progress = useMemo(() => {
//     if (!questions.length) return 0;
//     const answered = Object.keys(selections).length;
//     return Math.round((answered / questions.length) * 100);
//   }, [selections, questions.length]);

//   const computeScore = () => {
//     let score = 0;
//     for (const q of questions) {
//       const picked = selections[q.id];
//       if (typeof picked === "number" && q.options[picked]?.isTrue) score += 1;
//     }
//     return score;
//   };

//   const submit = async () => {
//     const unanswered = questions.filter((q) => selections[q.id] === undefined);
//     if (unanswered.length > 0) {
//       setErrorMessage("Please answer all questions before submitting.");
//       const firstId = unanswered[0].id;
//       const targetIdx = questions.findIndex((q) => q.id === firstId);
//       if (targetIdx >= 0) setIndex(targetIdx);
//       return;
//     }

//     const score = computeScore();

//     try {
//       await submitResult(Number(id), score);
//       setSuccessMessage("Result submitted successfully.");
//     } catch (e) {
//       console.warn("Submit result failed:", e?.response?.data || e.message);
//     }

//     navigate("/test/result", { state: { score, total: questions.length } });
//   };

//   if (loading) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container className="text-center">
//           <Spinner animation="border" />
//         </Container>
//       </section>
//     );
//   }

//   if (!quiz) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container>
//           <Alert variant="danger">Quiz not found.</Alert>
//         </Container>
//       </section>
//     );
//   }

//   const pickedIdx = selections[current?.id];
//   const correctIdx = current?.options?.findIndex((o) => o.isTrue) ?? -1;

//   // style helpers
//   const baseItem =
//     "d-block w-100 text-start mb-2 py-3 px-3 rounded-3 border";
//   const defaultClasses =
//     "border-primary text-body bg-white"; // blue border
//   const hoverStyle = { transition: "background-color .15s" };
//   const hoverBg = !revealed ? { backgroundColor: "#eef6ff" } : {}; // light pastel blue on hover (only before reveal)

//   const getOptionClasses = (i) => {
//     if (!revealed) {
//       // before reveal: outline-primary feel
//       return `${baseItem} ${defaultClasses}`;
//     }
//     // after reveal: color coding
//     if (i === correctIdx) return `${baseItem} border-success bg-success text-white`;
//     if (i === pickedIdx && pickedIdx !== correctIdx)
//       return `${baseItem} border-danger bg-danger text-white`;
//     return `${baseItem} border-light bg-light`;
//   };

//   const getIcon = (i) => {
//     if (!revealed) return null;
//     if (i === correctIdx)
//       return <i className="bi bi-check-circle-fill ms-auto" />;
//     if (i === pickedIdx && pickedIdx !== correctIdx)
//       return <i className="bi bi-x-circle-fill ms-auto" />;
//     return null;
//   };

//   return (
//     <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
//       {/* small inline CSS for hover (only applies pre-reveal) */}
//       <style>{`
//         .option-item:not(.revealed):hover { background-color: #eef6ff !important; }
//       `}</style>

//       <Container>
//         <Row className="justify-content-center">
//           <Col lg={10} xl={9}>
//             <Card className="border-0 shadow-sm rounded-3">
//               <Card.Header className="bg-white border-0 pt-4 px-4">
//                 <div className="d-flex justify-content-between align-items-start">
//                   <div>
//                     <h4 className="mb-1">{quiz.title}</h4>
//                     <small className="text-muted">{quiz.category}</small>
//                   </div>
//                   <span className="badge bg-light text-dark border">
//                     {progress}%
//                   </span>
//                 </div>
//                 <div className="mt-3">
//                   <ProgressBar now={progress} />
//                 </div>
//               </Card.Header>

//               <Card.Body className="px-4 pb-4">
//                 {/* Question */}
//                 <div className="mb-2">
//                   <div className="d-flex justify-content-between mb-2">
//                     <strong>
//                       Question {index + 1} / {questions.length}
//                     </strong>
//                     <span className="text-muted text-capitalize">
//                       {current?.difficulty}
//                     </span>
//                   </div>
//                   <p className="mb-3">{current?.text}</p>

//                   <div ref={listRef}>
//                     {current?.options?.map((opt, i) => (
//                       <button
//                         key={i}
//                         type="button"
//                         disabled={revealed} // lock after reveal
//                         onClick={() => onPick(current.id, i)}
//                         className={`${getOptionClasses(i)} option-item ${
//                           revealed ? "revealed" : ""
//                         }`}
//                         style={hoverStyle}
//                       >
//                         <span>{opt.description}</span>
//                         {getIcon(i)}
//                       </button>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Nav */}
//                 <div className="d-flex justify-content-between mt-3">
//                   <Button
//                     variant="outline-secondary"
//                     disabled={index === 0}
//                     onClick={() => setIndex((i) => Math.max(0, i - 1))}
//                   >
//                     Previous
//                   </Button>

//                   {index < questions.length - 1 ? (
//                     <Button
//                       variant="primary"
//                       onClick={() =>
//                         setIndex((i) => Math.min(questions.length - 1, i + 1))
//                       }
//                       disabled={!revealed} // only after reveal
//                     >
//                       Next
//                     </Button>
//                   ) : (
//                     <Button
//                       variant="success"
//                       onClick={submit}
//                       disabled={!revealed} // only after reveal
//                     >
//                       Submit
//                     </Button>
//                   )}
//                 </div>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// }



// ------------------------------------------------------------------





// src/views/quizzes/QuizView.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Container,
  Card,
  Button,
  ProgressBar,
  Spinner,
  Alert,
  Row,
  Col,
  Badge,
} from "react-bootstrap";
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

  // ---- TIMER state ----
  const [remaining, setRemaining] = useState(0); // seconds
  const timerRef = useRef(null);
  const halfWarnedRef = useRef(false);
  const minuteWarnedRef = useRef(false);

  const questions = quiz?.questions || [];
  const current = questions[index];

  // ---- Fetch quiz ----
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

  // ---- Start / manage timer once we know questions length ----
  useEffect(() => {
    if (!questions.length) return;
    // 1 minute per question
    const total = questions.length * 60;
    setRemaining(total);

    // clear any existing
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setRemaining((sec) => {
        if (sec <= 1) {
          clearInterval(timerRef.current);
          // Force submit on timeout
          submit(true);
          return 0;
        }
        const next = sec - 1;
        // half-time warning (only once)
        if (!halfWarnedRef.current && next === Math.floor(total / 2)) {
          halfWarnedRef.current = true;
          setErrorMessage?.("Half the time has passed.");
        }
        // 1-minute warning (only once)
        if (!minuteWarnedRef.current && next === 60) {
          minuteWarnedRef.current = true;
          setErrorMessage?.("Only 1 minute remaining!");
        }
        return next;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions.length]); // start when quiz is ready

  // ---- Helpers ----
  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
    };

  const onPick = (questionId, optionIdx) =>
    setSelections((prev) => ({ ...prev, [questionId]: optionIdx }));

  // PROGRESS = where you are, not how many answered
  const progress = useMemo(() => {
    if (!questions.length) return 0;
    return Math.round(((index + 1) / questions.length) * 100);
  }, [index, questions.length]);

  const answeredCount = useMemo(
    () => Object.keys(selections).length,
    [selections]
  );

  const computeScore = () => {
    let score = 0;
    for (const q of questions) {
      const picked = selections[q.id];
      if (typeof picked === "number" && q.options[picked]?.isTrue) score += 1;
    }
    return score;
  };

  const goPrev = () => setIndex((i) => Math.max(0, i - 1));
  const goNext = () => setIndex((i) => Math.min(questions.length - 1, i + 1));

  // submit(force = false): if force=true, skip unanswered check (timer expiry)
  const submit = async (force = false) => {
    if (!force) {
      const unanswered = questions.filter((q) => selections[q.id] === undefined);
      if (unanswered.length > 0) {
        setErrorMessage(
          `Please answer all questions before submitting. (${unanswered.length} remaining)`
        );
        const firstId = unanswered[0].id;
        const targetIdx = questions.findIndex((q) => q.id === firstId);
        if (targetIdx >= 0) setIndex(targetIdx);
        return;
      }
    }

    // stop timer if running
    if (timerRef.current) clearInterval(timerRef.current);

    const score = computeScore();

    try {
      await submitResult(Number(id), score);
      if (force) {
        setErrorMessage?.("Time is up. Your quiz was submitted.");
      } else {
        setSuccessMessage?.("Result submitted successfully.");
      }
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

  // Timer badge color cues
  const totalSeconds = questions.length * 60 || 1;
  const danger = remaining <= 60;
  const warning = remaining <= Math.floor(totalSeconds / 2) && !danger;
  const timeVariant = danger ? "danger" : warning ? "warning" : "secondary";

  return (
    <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
      <Container>
        <Row className="justify-content-center">
          <Col lg={10} xl={9}>
            <Card className="border-0 shadow-sm rounded-3">
              {/* Header */}
              <Card.Header className="bg-white border-0 pt-4 px-4">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
                  <div>
                    <h4 className="mb-1">{quiz.title}</h4>
                    <div className="d-flex align-items-center gap-2">
                      <small className="text-muted">{quiz.category}</small>
                      <small className="text-muted">
                        • Answered {answeredCount}/{questions.length}
                      </small>
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <Badge bg={timeVariant}>{formatTime(remaining)}</Badge>
                    <Badge bg="light" text="dark" className="border">
                      {progress}%
                    </Badge>
                  </div>
                </div>
                <div className="mt-3">
                  <ProgressBar now={progress} />
                </div>
              </Card.Header>

              {/* Body */}
              <Card.Body className="px-4 pb-4">
                {/* Question */}
                <div className="mb-2">
                  <div className="d-flex justify-content-between mb-2">
                    <strong>
                      Question {index + 1} / {questions.length}
                    </strong>
                    <span className="text-muted text-capitalize">
                      {current?.difficulty}
                    </span>
                  </div>
                  <p className="mb-3">{current?.text}</p>

                  <div>
                    {current?.options?.map((opt, i) => {
                      const picked = selections[current.id] === i;
                      return (
                        <Button
                          key={i}
                          variant={picked ? "primary" : "outline-primary"}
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
                    variant="outline-secondary"
                    disabled={index === 0}
                    onClick={goPrev}
                  >
                    Previous
                  </Button>

                  {index < questions.length - 1 ? (
                    <Button variant="primary" onClick={goNext}>
                      Next
                    </Button>
                  ) : (
                    <Button variant="success" onClick={() => submit(false)}>
                      Submit
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
