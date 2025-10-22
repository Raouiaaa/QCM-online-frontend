const questions = [
  {
    id: 1,
    question: "What does REST stand for in API design?",
    options: [
      { description: "Representational State Transfer", isTrue: true },
      { description: "Remote Execution of Server Transactions", isTrue: false },
      { description: "Runtime Environment for Service Testing", isTrue: false },
      { description: "Rapid Endpoint System Transfer", isTrue: false }
    ],
    difficulty: "easy"
  },
  {
    id: 2,
    question: "Which HTTP method is typically idempotent?",
    options: [
      { description: "POST", isTrue: false },
      { description: "GET", isTrue: true },
      { description: "PATCH", isTrue: false },
      { description: "CONNECT", isTrue: false }
    ],
    difficulty: "medium"
  },
  {
    id: 3,
    question: "In React, which hook creates local state?",
    options: [
      { description: "useReducer", isTrue: false },
      { description: "useState", isTrue: true },
      { description: "useMemo", isTrue: false },
      { description: "useEffect", isTrue: false }
    ],
    difficulty: "easy"
  },
  {
    id: 4,
    question: "What does Prisma help with primarily?",
    options: [
      { description: "Frontend UI components", isTrue: false },
      { description: "DB schema & queries", isTrue: true },
      { description: "HTTP routing", isTrue: false },
      { description: "SSR in React", isTrue: false }
    ],
    difficulty: "medium"
  },
  {
    id: 5,
    question: "Which is NOT part of the MERN stack?",
    options: [
      { description: "MongoDB", isTrue: false },
      { description: "Express.js", isTrue: false },
      { description: "Ruby on Rails", isTrue: true },
      { description: "React", isTrue: false }
    ],
    difficulty: "easy"
  },
  {
    id: 6,
    question: "HTML5 attribute to make an input mandatory?",
    options: [
      { description: "mandatory", isTrue: false },
      { description: "required", isTrue: true },
      { description: "mustfill", isTrue: false },
      { description: "validate", isTrue: false }
    ],
    difficulty: "easy"
  },
  {
    id: 7,
    question: "Which SQL clause filters rows?",
    options: [
      { description: "WHERE", isTrue: true },
      { description: "FILTER", isTrue: false },
      { description: "GROUP BY", isTrue: false },
      { description: "ORDER BY", isTrue: false }
    ],
    difficulty: "medium"
  },
  {
    id: 8,
    question: "useEffect replaces which class lifecycle(s)?",
    options: [
      { description: "componentDidMount / componentDidUpdate", isTrue: true },
      { description: "shouldComponentUpdate", isTrue: false },
      { description: "getDerivedStateFromProps", isTrue: false },
      { description: "componentWillUnmount only", isTrue: false }
    ],
    difficulty: "medium"
  },
  {
    id: 9,
    question: "In Node.js, the event loop primarily handles…",
    options: [
      { description: "DB schema migrations", isTrue: false },
      { description: "Asynchronous callbacks", isTrue: true },
      { description: "React rendering", isTrue: false },
      { description: "CSS styling on server", isTrue: false }
    ],
    difficulty: "medium"
  },
  {
    id: 10,
    question: "Which library uses a centralized store & reducers?",
    options: [
      { description: "Redux", isTrue: true },
      { description: "Axios", isTrue: false },
      { description: "Bootstrap", isTrue: false },
      { description: "React Router", isTrue: false }
    ],
    difficulty: "hard"
  }
];

export default questions;

