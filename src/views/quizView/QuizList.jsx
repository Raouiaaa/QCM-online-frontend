// import React, { useEffect, useState } from "react";
// import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
// import { fetchQuizzes } from "../../api/quizApi";
// import { useNavigate } from "react-router-dom";

// export default function QuizList() {
//   const [quizzes, setQuizzes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await fetchQuizzes();
//         setQuizzes(data?.data || []);
//       } catch (e) {
//         console.error("Failed to fetch quizzes:", e?.response?.data || e.message);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   if (loading) {
//     return (
//       <section className="min-vh-100 d-flex align-items-center">
//         <Container className="text-center">
//           <Spinner animation="border" />
//         </Container>
//       </section>
//     );
//   }

//   return (
//     <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
//       <Container>
//         <h3 className="mb-4">Available Quizzes</h3>
//         <Row>
//           {quizzes.map((q) => (
//             <Col md={6} lg={4} key={q.id} className="mb-3">
//               <Card className="h-100 shadow-sm">
//                 <Card.Body>
//                   <Card.Title className="mb-2">{q.title}</Card.Title>
//                   <Card.Subtitle className="mb-2 text-muted">{q.category}</Card.Subtitle>
//                   <Card.Text className="mb-3">
//                     {q.questionsCount} questions
//                   </Card.Text>
//                   <Button variant="dark" onClick={() => navigate(`/quiz/${q.id}/intro`)}>
//                     Start
//                   </Button>
//                 </Card.Body>
//               </Card>
//             </Col>
//           ))}
//         </Row>
//       </Container>
//     </section>
//   );
// }



// import React, { useEffect, useState } from "react";
// import {
//   Container,
//   Row,
//   Col,
//   Card,
//   Button,
//   Placeholder,
// } from "react-bootstrap";
// import { fetchQuizzes } from "../../api/quizApi";
// import { useNavigate } from "react-router-dom";

// export default function QuizList() {
//   const [quizzes, setQuizzes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await fetchQuizzes();
//         setQuizzes(data?.data || []);
//       } catch (e) {
//         console.error("Failed to fetch quizzes:", e?.response?.data || e.message);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const DifficultyBadge = ({ value }) => {
//     const v = (value || "").toLowerCase();
//     const map = { easy: "success", medium: "warning", hard: "danger" };
//     const variant = map[v] || "secondary";
//     return <span className={`badge bg-${variant}`}>{value || "—"}</span>;
//   };

//   return (
//     <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
//       <Container>
//         <div className="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-4">
//           <div>
//             <h2 className="mb-1">Available Quizzes</h2>
//             <small className="text-muted">Pick a quiz to get started.</small>
//           </div>
//         </div>

//         {loading ? (
//           <Row className="g-4">
//             {Array.from({ length: 6 }).map((_, i) => (
//               <Col md={6} lg={4} key={i}>
//                 <Card className="h-100 border-0 shadow-sm rounded-3">
//                   <Card.Body>
//                     <div className="d-flex justify-content-between mb-3">
//                       <Placeholder as="span" animation="glow">
//                         <Placeholder xs={5} />
//                       </Placeholder>
//                       <Placeholder as="span" animation="glow">
//                         <Placeholder xs={2} />
//                       </Placeholder>
//                     </div>
//                     <Placeholder as={Card.Title} animation="glow">
//                       <Placeholder xs={7} /> <Placeholder xs={4} />
//                     </Placeholder>
//                     <Placeholder as={Card.Text} animation="glow" className="mb-3">
//                       <Placeholder xs={6} />
//                     </Placeholder>
//                     <Placeholder.Button variant="secondary" xs={12} />
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         ) : (
//           <Row className="g-4">
//             {quizzes.map((q) => (
//               <Col md={6} lg={4} key={q.id}>
//                 <Card className="h-100 border-0 shadow-sm rounded-3">
//                   <Card.Body className="p-4">
//                     <div className="d-flex justify-content-between align-items-center mb-2">
//                       <span className="badge bg-light text-dark border">{q.category}</span>
//                       <DifficultyBadge value={q.difficulty} />
//                     </div>

//                     <Card.Title className="mb-1">{q.title}</Card.Title>
//                     <Card.Subtitle className="text-muted mb-3">
//                       {q.questionsCount} questions
//                     </Card.Subtitle>

//                     <Button
//                       variant="dark"
//                       className="w-100"
//                       onClick={() => navigate(`/quiz/${q.id}/intro`)}
//                     >
//                       Start
//                     </Button>
//                   </Card.Body>
//                 </Card>
//               </Col>
//             ))}
//           </Row>
//         )}
//       </Container>
//     </section>
//   );
// }




// src/views/quizzes/QuizList.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Placeholder,
  Form,
  InputGroup,
} from "react-bootstrap";
import { fetchQuizzes } from "../../api/quizApi";
import { useNavigate } from "react-router-dom";

export default function QuizList() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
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

  // Build category list from data
  const categories = useMemo(() => {
    const set = new Set(quizzes.map(q => q.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [quizzes]);

  // Apply search + category filter
  const filtered = useMemo(() => {
    let list = [...quizzes];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(item =>
        item.title?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
      );
    }
    if (category !== "All") {
      list = list.filter(item => item.category === category);
    }
    return list;
  }, [quizzes, query, category]);

  const DifficultyBadge = ({ value }) => {
    const v = (value || "").toLowerCase();
    const map = { easy: "success", medium: "warning", hard: "danger" };
    const variant = map[v] || "secondary";
    return <span className={`badge bg-${variant}`}>{value || "—"}</span>;
  };

  return (
    <section className="min-vh-100 py-4" style={{ backgroundColor: "#f5f9fc" }}>
      <Container>
        {/* Header bar */}
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4 pb-2 border-bottom">
          <div>
            <h2 className="mb-1">Available Quizzes</h2>
            <small className="text-muted">Search or filter by category.</small>
          </div>

          {/* Controls: Search + Category */}
          <div className="d-flex gap-2">
            <InputGroup>
              <InputGroup.Text id="search-addon">
                <i className="bi bi-search" />
              </InputGroup.Text>
              <Form.Control
                aria-describedby="search-addon"
                placeholder="Search quizzes..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </InputGroup>

            <Form.Select
              style={{ minWidth: 180 }}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Form.Select>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <Row className="g-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Col md={6} lg={4} key={i}>
                <Card className="h-100 border-0 shadow-sm rounded-3">
                  <Card.Body>
                    <div className="d-flex justify-content-between mb-3">
                      <Placeholder as="span" animation="glow">
                        <Placeholder xs={5} />
                      </Placeholder>
                      <Placeholder as="span" animation="glow">
                        <Placeholder xs={2} />
                      </Placeholder>
                    </div>
                    <Placeholder as={Card.Title} animation="glow">
                      <Placeholder xs={7} /> <Placeholder xs={4} />
                    </Placeholder>
                    <Placeholder as={Card.Text} animation="glow" className="mb-3">
                      <Placeholder xs={6} />
                    </Placeholder>
                    <Placeholder.Button variant="secondary" xs={12} />
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        ) : filtered.length === 0 ? (
          <div className="text-center py-5 border rounded-3 bg-white">
            <p className="mb-1 fw-semibold">No quizzes found</p>
            <small className="text-muted">
              Try a different term or reset the filters.
            </small>
          </div>
        ) : (
          <Row className="g-4">
            {filtered.map((q) => (
              <Col md={6} lg={4} key={q.id}>
                <Card className="h-100 border-0 shadow-sm rounded-3">
                  <Card.Body className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-light text-dark border">{q.category}</span>
                      <DifficultyBadge value={q.difficulty} />
                    </div>

                    <Card.Title className="mb-1">{q.title}</Card.Title>
                    <Card.Subtitle className="text-muted mb-3">
                      {q.questionsCount} questions
                    </Card.Subtitle>

                    <Button
                      variant="dark"
                      className="w-100"
                      onClick={() => navigate(`/quiz/${q.id}/intro`)}
                    >
                      Start
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}
