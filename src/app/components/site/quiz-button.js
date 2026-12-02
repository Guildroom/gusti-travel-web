"use client";

import { useJourney } from "./journey-provider";

export default function QuizButton({
  children,
  className = "btn",
  theme = null,
  ...props
}) {
  const { openJourney } = useJourney();

  return (
    <button
      type="button"
      className={className}
      onClick={() => openJourney(theme)}
      {...props}
    >
      {children}
    </button>
  );
}
