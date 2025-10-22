import { createContext, useContext, useMemo, useState } from "react";
import questionsData from "../questions";

const QuizContext = createContext();

export function QuizProvider({ children }) {
  const questions = useMemo(() => questionsData, []);
  const [currentIndex, setCurrentIndex] = useState(0);
  // selections: { [questionId]: selectedOptionIndex }
  const [selections, setSelections] = useState({});

  const current = questions[currentIndex];

  const selectOption = (questionId, optionIndex) => {
    setSelections((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const next = () => setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
  const prev = () => setCurrentIndex((i) => Math.max(i - 1, 0));

  const computeScore = () => {
    let score = 0;
    for (const q of questions) {
      const picked = selections[q.id];
      if (typeof picked === "number" && q.options[picked]?.isTrue) {
        score += 1;
      }
    }
    return score;
  };

  return (
    <QuizContext.Provider
      value={{ questions, currentIndex, current, selections, selectOption, next, prev, computeScore }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export const useQuiz = () => useContext(QuizContext);
