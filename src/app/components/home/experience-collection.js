"use client";

import Link from "next/link";
import { useState } from "react";
import { experiences } from "../../data/sunya";

const filters = [
  { id: "all", label: "All experiences" },
  { id: "culture", label: "Culture" },
  { id: "spirit", label: "Spiritual" },
  { id: "adventure", label: "Adventure" },
  { id: "social", label: "Instagram" },
  { id: "slow", label: "Slow travel" },
  { id: "ocean", label: "Ocean" },
];

export default function ExperienceCollection() {
  const [filter, setFilter] = useState("all");

  return (
    <section className="section experiences" id="experiences">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">The collection</div>
            <h2>
              Follow what <em>moves you.</em>
            </h2>
          </div>
          <p>
            Each experience is a starting point. Combine themes, change the pace,
            and create a journey that feels entirely your own.
          </p>
        </div>

        <div className="filters" aria-label="Filter experiences">
          {filters.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`filter ${filter === item.id ? "active" : ""}`}
              data-filter={item.id}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="cards" id="experienceCards">
          {experiences.map((experience) => (
            <article
              className="experience"
              data-category={experience.id}
              key={experience.id}
              hidden={filter !== "all" && filter !== experience.id}
            >
              <Link
                href={`/experiences/${experience.id}`}
                className={`card-photo photo ${experience.id}`}
                aria-label={`Explore ${experience.name}`}
              >
                <span>{experience.badge}</span>
              </Link>
              <div className="card-body">
                <div className="eyebrow">{experience.tag}</div>
                <h3>
                  <Link href={`/experiences/${experience.id}`}>
                    {experience.name}
                  </Link>
                </h3>
                <p>{experience.desc}</p>
                <Link
                  href={`/experiences/${experience.id}`}
                  className="textlink"
                >
                  Discover the experience <span className="arrow">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
