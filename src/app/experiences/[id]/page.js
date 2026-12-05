import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "../../components/site/page-hero";
import QuizButton from "../../components/site/quiz-button";
import { experiences, wa } from "../../data/sunya";

export function generateStaticParams() {
  return experiences.map((experience) => ({ id: experience.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    return { title: "Experience not found" };
  }

  return {
    title: experience.name,
    description: experience.desc,
  };
}

export default async function ExperiencePage({ params }) {
  const { id } = await params;
  const experience = experiences.find((item) => item.id === id);

  if (!experience) {
    notFound();
  }

  const related = experiences
    .filter((item) => item.id !== experience.id)
    .slice(0, 3);

  const enquiry = `Hello Sunya Journeys! I'd like to explore "${experience.name}" as part of a private Bali journey.`;

  return (
    <>
      <PageHero
        eyebrow={experience.tag}
        title={experience.name}
        subtitle={experience.desc}
        image={experience.image}
        imageAlt={`${experience.name} illustrative imagery`}
        crumbs={[
          { label: "Experiences", href: "/experiences" },
          { label: experience.name },
        ]}
        className="detail-hero"
      >
        <div className="detail-facts">
          <span>◈ {experience.area}</span>
          <span>✧ {experience.badge}</span>
        </div>
      </PageHero>

      <section>
        <div className="wrap detail-layout">
          <div className="detail-flow">
            <div
              className="detail-image photo"
              style={{ "--image": `url("${experience.image}")` }}
              role="img"
              aria-label={`${experience.name} illustrative imagery`}
            />

            <div className="detail-block">
              <div className="eyebrow" style={{ color: "#89714e", marginBottom: 12 }}>
                About this experience
              </div>
              <h2>A starting point, shaped around you.</h2>
              <p>{experience.desc}</p>
              <p>
                This is a private {experience.badge.toLowerCase()} experience
                across {experience.area.toLowerCase()}. Your designer will adapt
                the route, timing and level of activity to suit your group, your
                travel dates and the way you like to explore.
              </p>
            </div>

            <div className="detail-block">
              <h2>Experiences we can explore</h2>
              <ul className="check-list">
                {experience.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="notice">
                Examples only; subject to availability, local permissions,
                conditions and your preferences.
              </p>
            </div>

            <div className="detail-block">
              <h2>A possible rhythm</h2>
              <div className="itinerary-list">
                {experience.days.map((day, index) => (
                  <div className="itinerary-day" key={day}>
                    <b>DAY {String(index + 1).padStart(2, "0")}</b>
                    <div>
                      <h3>{day}</h3>
                      <span
                        style={{
                          color: "var(--muted)",
                          display: "block",
                          fontSize: 12,
                          marginTop: 4,
                        }}
                      >
                        {experience.area} · Flexible pacing
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="notice">
                A suggested rhythm only. Days can be combined, extended or
                softened to suit the rest of your journey.
              </p>
            </div>

            <div className="detail-block">
              <h2>Good to know</h2>
              <ul className="check-list">
                <li>Private arrangements for your own party</li>
                <li>Timings and activities adapted to your preferences</li>
                <li>Local guidance with respect for Balinese customs</li>
                <li>Clear inclusions and a tailored quotation before booking</li>
              </ul>
            </div>
          </div>

          <aside>
            <div className="booking-card">
              <div className="eyebrow">Your private journey</div>
              <div className="booking-price">
                Tailored
                <small>to your dates & interests</small>
              </div>
              <div className="booking-rows">
                <div className="booking-row">
                  <span>Area</span>
                  <span>{experience.area}</span>
                </div>
                <div className="booking-row">
                  <span>Theme</span>
                  <span>{experience.tag.split("/ ")[1]}</span>
                </div>
                <div className="booking-row">
                  <span>Best for</span>
                  <span>{experience.badge}</span>
                </div>
              </div>
              <QuizButton className="btn" theme={experience.id}>
                Build a journey around this <span className="arrow">↗</span>
              </QuizButton>
              <a
                href={wa(enquiry)}
                className="textlink"
                style={{ marginTop: 18 }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on WhatsApp <span className="arrow">↗</span>
              </a>
              <p className="notice">
                Every journey is private and tailored. Your designer will confirm
                the final route, inclusions and quotation with you.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" style={{ background: "#ece5d8" }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Keep exploring</div>
              <h2>
                Other ways to <em>feel Bali.</em>
              </h2>
            </div>
            <Link href="/experiences" className="textlink">
              All experiences <span className="arrow">↗</span>
            </Link>
          </div>

          <div className="cards">
            {related.map((item) => (
              <Link
                href={`/experiences/${item.id}`}
                className="experience"
                key={item.id}
              >
                <div
                  className="card-photo photo"
                  style={{ "--image": `url("${item.image}")` }}
                  role="img"
                  aria-label={`${item.name} illustrative imagery`}
                >
                  <span>{item.badge}</span>
                </div>
                <div className="card-body">
                  <div className="eyebrow">{item.tag}</div>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <span className="textlink">
                    Explore experience <span className="arrow">↗</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
