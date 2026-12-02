import { initialMessage, wa } from "../../data/sunya";

export default function FloatWhatsApp() {
  return (
    <a
      className="floatwa"
      href={wa(initialMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Ask Sunya Journeys on WhatsApp"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 11.5a9 9 0 0 1-13.5 7.8L3 21l1.5-4.5A9 9 0 1 1 21 11.5Z" />
        <path d="M8.5 7.8c-1.2.9-.2 3.2 1.2 4.6s3.8 2.6 4.7 1.3l.8-1-2.4-1.2-.7.8c-1-.5-1.7-1.2-2.2-2.2l.7-.8-1.1-2.1-.9.6Z" />
      </svg>
    </a>
  );
}
