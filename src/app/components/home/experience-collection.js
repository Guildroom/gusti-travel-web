"use client";

import { useState } from "react";
import Dialog from "../site/dialog";
import { useJourney } from "../site/journey-provider";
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
  const [detailId, setDetailId] = useState(null);
  const { openJourney } = useJourney();

  const detail = experiences.find((experience) => experience.id === detailId);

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
              <div
                className={`card-photo photo ${experience.id}`}
                role="img"
                aria-label="Illustrative travel imagery"
              >
                <span>{experience.badge}</span>
              </div>
              <div className="card-body">
                <div className="eyebrow">{experience.tag}</div>
                <h3>{experience.name}</h3>
                <p>{experience.desc}</p>
                <button
                  type="button"
                  className="textlink"
                  onClick={() => setDetailId(experience.id)}
                >
                  Discover the experience <span className="arrow">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog
        open={Boolean(detail)}
        onClose={() => setDetailId(null)}
        labelledBy="detailTitle"
      >
        <div className="dialog-top">
          <span className="eyebrow">The Sunya collection</span>
          <button
            type="button"
            className="close"
            onClick={() => setDetailId(null)}
            aria-label="Close experience details"
          >
            ×
          </button>
        </div>
        {detail ? (
          <div id="detailContent">
            <div
              className={`detail-photo photo ${detail.id}`}
              role="img"
              aria-label="Illustrative travel imagery"
            />
            <div className="detail-body">
              <div className="eyebrow" style={{ color: "#89714e", marginBottom: 12 }}>
                {detail.tag} · {detail.area}
              </div>
              <h2 id="detailTitle">{detail.name}</h2>
              <p>{detail.desc}</p>
              <h3 style={{ fontSize: 22 }}>Experiences we can explore</h3>
              <ul>
                {detail.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="notice">
                Examples only; subject to availability, local permissions,
                conditions and your preferences.
              </p>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setDetailId(null);
                  openJourney(detail.id);
                }}
              >
                Build a journey around this <span className="arrow">↗</span>
              </button>
            </div>
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
