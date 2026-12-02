"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandImages from "./brand";
import QuizButton from "./quiz-button";

const links = [
  { href: "/#philosophy", label: "Our philosophy" },
  { href: "/#experiences", label: "Experiences" },
  { href: "/tour", label: "Tours" },
  { href: "/activity", label: "Activities" },
  { href: "/#faq", label: "FAQs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="nav">
      <div className="wrap navin">
        <Link href="/" className="logo" aria-label="Sunya Journeys home">
          <BrandImages priority />
        </Link>

        <nav
          id="navlinks"
          className={`navlinks ${open ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <QuizButton className="btn">
          Design my journey <span className="arrow">↗</span>
        </QuizButton>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navlinks"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
