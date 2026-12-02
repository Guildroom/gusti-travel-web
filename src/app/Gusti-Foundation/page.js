"use client";

import { useState } from "react";
import PageHero from "../components/site/page-hero";
import { wa } from "../data/sunya";

const projects = [
  {
    id: 1,
    title: "Education for Underprivileged Children",
    description:
      "Providing free education and school supplies to children in remote villages.",
    image: "/images/experience-culture.jpg",
    raised: "$12,500",
    goal: "$20,000",
    percentage: 62,
  },
  {
    id: 2,
    title: "Clean Water Initiative",
    description:
      "Installing water filtration systems in communities without access to clean water.",
    image: "/images/experience-ocean.jpg",
    raised: "$8,300",
    goal: "$15,000",
    percentage: 55,
  },
  {
    id: 3,
    title: "Traditional Arts Preservation",
    description:
      "Supporting local artists and preserving Balinese cultural heritage.",
    image: "/images/experience-culture.jpg",
    raised: "$15,700",
    goal: "$25,000",
    percentage: 63,
  },
];

const focusAreas = [
  {
    icon: "✧",
    title: "Education",
    text: "Supporting education initiatives for underprivileged children in rural areas.",
  },
  {
    icon: "◇",
    title: "Environment",
    text: "Protecting natural resources and promoting sustainable tourism practices.",
  },
  {
    icon: "◎",
    title: "Culture",
    text: "Preserving traditional arts, crafts and cultural heritage for future generations.",
  },
];

export default function SunyaFoundationPage() {
  const [donationAmount, setDonationAmount] = useState("");
  const [selectedProject, setSelectedProject] = useState("general");
  const [error, setError] = useState("");

  const handleDonate = () => {
    if (!donationAmount || Number(donationAmount) <= 0) {
      setError("Please enter a valid donation amount.");
      return;
    }

    setError("");
    const projectName =
      selectedProject === "general"
        ? "Sunya Foundation (General Fund)"
        : projects.find((project) => project.id.toString() === selectedProject)
            ?.title;

    const message = `Hello Sunya Journeys! I would like to donate $${donationAmount} to ${projectName}.`;
    window.open(wa(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        eyebrow="Giving back"
        title="Sunya Foundation"
        subtitle="Making a difference, one journey at a time. Ten percent of every tour profit goes directly to supporting local communities and preserving Bali’s natural and cultural heritage."
        image="/images/philosophy.jpg"
        crumbs={[{ label: "Sunya Foundation" }]}
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Our mission</div>
              <h2>
                Travel that gives
                <br />
                something <em>back.</em>
              </h2>
            </div>
            <p>
              A belief that tourism should leave Bali stronger, kinder and more
              resilient for the people who call it home.
            </p>
          </div>
          <div className="values-grid three">
            {focusAreas.map((area) => (
              <div className="value-card" key={area.title}>
                <span className="miniicon">{area.icon}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="wrap">
          <h2>Our impact in 2024</h2>
          <div className="stats-grid">
            <div className="stat">
              <b>1,250+</b>
              <span>Children educated</span>
            </div>
            <div className="stat">
              <b>45</b>
              <span>Villages supported</span>
            </div>
            <div className="stat">
              <b>$125K+</b>
              <span>Funds raised</span>
            </div>
            <div className="stat">
              <b>100+</b>
              <span>Artists supported</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Current projects</div>
              <h2>
                Where your support
                <br />
                makes a <em>difference.</em>
              </h2>
            </div>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <div className="project-card" key={project.id}>
                <div
                  className="project-image photo"
                  style={{ "--image": `url("${project.image}")` }}
                  role="img"
                  aria-label={`${project.title} illustrative imagery`}
                />
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-progress-meta">
                    <span>{project.raised} raised</span>
                    <span>{project.goal} goal</span>
                  </div>
                  <div className="progress">
                    <i style={{ width: `${project.percentage}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#ece5d8" }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Make a donation</div>
              <h2>
                Every contribution
                <br />
                becomes <em>something real.</em>
              </h2>
            </div>
            <p>
              Your contribution helps us continue our mission to support local
              communities and preserve Bali’s heritage.
            </p>
          </div>

          <div className="donation-wrap">
            <div className="donation-card">
              <h2>Make a donation</h2>
              <p>
                Choose a fund, add an amount and we will open a pre-filled
                WhatsApp message. Nothing is sent until you choose to send it.
              </p>

              <div className="field">
                <label htmlFor="donationProject">Select project</label>
                <select
                  id="donationProject"
                  value={selectedProject}
                  onChange={(event) => setSelectedProject(event.target.value)}
                >
                  <option value="general">General Fund</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id.toString()}>
                      {project.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="donationAmount">Donation amount (USD)</label>
                <input
                  id="donationAmount"
                  type="number"
                  min="1"
                  value={donationAmount}
                  onChange={(event) => setDonationAmount(event.target.value)}
                  placeholder="Enter amount"
                />
              </div>

              <div className="amount-grid">
                {[10, 25, 50, 100].map((amount) => (
                  <button
                    type="button"
                    key={amount}
                    className={`amount-btn ${
                      donationAmount === amount.toString() ? "active" : ""
                    }`}
                    onClick={() => setDonationAmount(amount.toString())}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              {error ? (
                <p className="notice" style={{ color: "#a4715f" }}>
                  {error}
                </p>
              ) : null}

              <button type="button" className="btn" onClick={handleDonate}>
                Donate via WhatsApp <span className="arrow">↗</span>
              </button>
              <p className="notice">
                You will be redirected to WhatsApp to continue your donation.
              </p>
            </div>

            <div>
              <div className="eyebrow" style={{ marginBottom: 16 }}>
                How your donation helps
              </div>
              <div className="impact-grid">
                <div className="impact-card">
                  <span className="miniicon">✧</span>
                  <div>
                    <h4>$25</h4>
                    <p>Provides school supplies for one child for a year.</p>
                  </div>
                </div>
                <div className="impact-card">
                  <span className="miniicon">◇</span>
                  <div>
                    <h4>$100</h4>
                    <p>Installs a water filter for a family.</p>
                  </div>
                </div>
                <div className="impact-card">
                  <span className="miniicon">◎</span>
                  <div>
                    <h4>$250</h4>
                    <p>Supports a local artist for three months.</p>
                  </div>
                </div>
              </div>

              <div className="transparency">
                <b>90%</b>
                <p>
                  Of all donations go directly to project implementation, with
                  only 10% for administrative costs. Ten percent of every tour
                  profit also goes directly to the foundation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
