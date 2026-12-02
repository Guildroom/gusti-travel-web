"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import QuizModal from "./quiz-modal";

const JourneyContext = createContext(null);

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error("useJourney must be used inside JourneyProvider");
  }
  return context;
}

export default function JourneyProvider({ children }) {
  const [quiz, setQuiz] = useState({ open: false, theme: null });

  const openJourney = useCallback((theme = null) => {
    setQuiz({ open: true, theme });
  }, []);

  const closeJourney = useCallback(() => {
    setQuiz((current) => ({ ...current, open: false }));
  }, []);

  const value = useMemo(() => ({ openJourney }), [openJourney]);

  return (
    <JourneyContext.Provider value={value}>
      {children}
      <QuizModal
        open={quiz.open}
        initialTheme={quiz.theme}
        onClose={closeJourney}
      />
    </JourneyContext.Provider>
  );
}
