import Link from "next/link";
import BrandImages from "./brand";
import QuizButton from "./quiz-button";
import { initialMessage, wa } from "../../data/sunya";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="logo" aria-label="Sunya Journeys home">
              <BrandImages stacked />
            </Link>
            <p>
              Private, thoughtfully crafted travel through the island of Bali,
              Indonesia.
            </p>
          </div>

          <div>
            <h4>Discover</h4>
            <Link href="/#philosophy">Our philosophy</Link>
            <Link href="/#experiences">Experiences</Link>
            <Link href="/#how">How it works</Link>
            <Link href="/#faq">Frequently asked questions</Link>
          </div>

          <div>
            <h4>Explore</h4>
            <Link href="/tour">Tours</Link>
            <Link href="/activity">Activities</Link>
            <Link href="/about-us">About us</Link>
            <Link href="/our-team">Our team</Link>
          </div>

          <div>
            <h4>Plan your journey</h4>
            <QuizButton className="">Take the travel quiz</QuizButton>
            <Link href="/Gusti-Foundation">Sunya Foundation</Link>
            <a
              href={wa(initialMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp enquiry
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sunya Journeys</span>
          <span>Bali, Indonesia · Prototype / sample imagery</span>
        </div>
      </div>
    </footer>
  );
}
