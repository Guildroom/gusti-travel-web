"use client";

import { useEffect, useState } from "react";
import Dialog from "./dialog";
import BrandImages from "./brand";
import {
  questions,
  resultData,
  summaryText,
  wa,
} from "../../data/sunya";

const pad = (value) => String(value).padStart(2, "0");

export default function QuizModal({ open, initialTheme, onClose }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setAnswers(initialTheme ? { 2: [initialTheme] } : {});
    setName("");
    setNotes("");
  }, [open, initialTheme]);

  useEffect(() => {
    if (open) {
      document.getElementById("quizDialog")?.scrollTo({ top: 0 });
    }
  }, [step, open]);

  const restart = () => {
    setStep(0);
    setAnswers(initialTheme ? { 2: [initialTheme] } : {});
    setName("");
    setNotes("");
  };

  const selectOption = (value) => {
    const question = questions[step];
    setAnswers((previous) => {
      const prior = previous[step] || [];
      const next = question.multi
        ? prior.includes(value)
          ? prior.filter((item) => item !== value)
          : [...prior, value]
        : [value];
      return { ...previous, [step]: next };
    });
  };

  const next = () => {
    if ((answers[step] || []).length) {
      setStep((current) => current + 1);
    }
  };

  const back = () => {
    setStep((current) => Math.max(0, current - 1));
  };

  const savePlan = () => {
    const blob = new Blob([summaryText(answers, name.trim(), notes.trim())], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-sunya-journey.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  let content;

  if (step >= questions.length) {
    const result = resultData(answers);
    const title =
      result.themes.length === 1 ? result.themes[0].name : "Your Bali, Your Way";

    content = (
      <>
        <div className="eyebrow" style={{ color: "#89714e", marginBottom: 10 }}>
          Your personal travel profile
        </div>
        <h2 id="quizTitle">{title}</h2>
        <p className="question-help">
          A suggested starting point, created from your answers. Our local
          designer will refine the actual route with you.
        </p>
        <div className="result-box">
          <div className="eyebrow">Your journey at a glance</div>
          <p>
            <strong>
              {result.count === 14 ? "14+" : result.count}{" "}
              {result.count === 1 ? "day" : "days"} · {result.group} ·{" "}
              {result.pace} pace
            </strong>
            <br />
            {result.themes.map((theme) => theme.name).join(" + ")}
            <br />
            {result.comfort} service · {result.budget} budget preference ·{" "}
            {result.when}
          </p>
        </div>
        <h3 style={{ fontSize: 25 }}>A possible journey</h3>
        <div className="result-plan">
          {result.days.map((day, index) => (
            <div className="day" key={`${day[0]}-${index}`}>
              <b>DAY {pad(index + 1)}</b>
              <div>
                {day[0]}
                <span>{day[1]}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="notice">
          Illustrative outline only. Route, travel times, availability,
          activities, safety, inclusions and price require human review. Hotels
          and flights are not included.
        </p>
        <div className="field">
          <label htmlFor="guestName">Your name (optional)</label>
          <input
            id="guestName"
            autoComplete="given-name"
            placeholder="How should we address you?"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="guestNotes">Anything else we should know? (optional)</label>
          <textarea
            id="guestNotes"
            rows={3}
            placeholder="Exact dates, party size, children’s ages, interests, dietary or accessibility needs..."
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
        <div className="result-actions">
          <button
            type="button"
            className="btn"
            onClick={() => window.open(wa(summaryText(answers, name.trim(), notes.trim())), "_blank", "noopener,noreferrer")}
          >
            Discuss on WhatsApp <span className="arrow">↗</span>
          </button>
          <button type="button" className="btn outline" onClick={savePlan}>
            Save itinerary
          </button>
        </div>
        <p className="notice">
          WhatsApp opens a pre-filled draft. Nothing is sent until you choose to
          send it. No account or payment is required.
        </p>
        <div className="quiz-nav">
          <button
            type="button"
            className="textlink"
            onClick={() => setStep(questions.length - 1)}
          >
            ← Edit answers
          </button>
          <button type="button" className="textlink" onClick={restart}>
            Start again
          </button>
        </div>
      </>
    );
  } else {
    const question = questions[step];
    const selected = answers[step] || [];

    content = (
      <>
        <div className="progress-meta">
          <span>Discover your travel style</span>
          <span>
            {pad(step + 1)} / {pad(questions.length)}
          </span>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin="0"
          aria-valuemax={questions.length}
        >
          <div
            className="progress-bar"
            style={{ width: `${((step + 1) / questions.length) * 100}%` }}
          />
        </div>
        <h2 id="quizTitle">{question.label}</h2>
        <p className="question-help">{question.help}</p>
        <div className="options">
          {question.options.map(([value, title, description]) => {
            const isSelected = selected.includes(value);
            return (
              <button
                type="button"
                key={value}
                className={`option ${isSelected ? "selected" : ""}`}
                data-option={value}
                aria-pressed={isSelected}
                onClick={() => selectOption(value)}
              >
                <span className="marker">{isSelected ? "✓" : ""}</span>
                <span>
                  <strong>{title}</strong>
                  {description ? <small>{description}</small> : null}
                </span>
              </button>
            );
          })}
        </div>
        <div className="quiz-nav">
          <button
            type="button"
            className="btn outline"
            onClick={back}
            disabled={step === 0}
          >
            ← Back
          </button>
          <button
            type="button"
            className="btn"
            onClick={next}
            disabled={!selected.length}
          >
            {step === questions.length - 1 ? "See my journey" : "Continue"}{" "}
            <span className="arrow">→</span>
          </button>
        </div>
      </>
    );
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      labelledBy="quizTitle"
      id="quizDialog"
    >
      <div className="dialog-top">
        <div className="logo">
          <BrandImages />
        </div>
        <button
          type="button"
          className="close"
          onClick={onClose}
          aria-label="Close journey quiz"
        >
          ×
        </button>
      </div>
      <div className="dialog-main" id="quizContent">
        {content}
      </div>
    </Dialog>
  );
}
