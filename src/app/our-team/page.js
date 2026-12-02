import PageHero from "../components/site/page-hero";
import QuizButton from "../components/site/quiz-button";

export const metadata = {
  title: "Our team",
};

const teamMembers = [
  {
    id: 1,
    name: "I Made Gusti",
    role: "Founder & CEO",
    bio: "With over 15 years of experience in tourism, Gusti founded the company to share Bali’s beauty with the world.",
  },
  {
    id: 2,
    name: "Kadek Sari",
    role: "Operations Manager",
    bio: "Ensures every journey runs smoothly and all guests have an exceptional experience.",
  },
  {
    id: 3,
    name: "Wayan Putra",
    role: "Head Tour Guide",
    bio: "Licensed guide with deep knowledge of Balinese culture, history and hidden gems.",
  },
  {
    id: 4,
    name: "Nyoman Dewi",
    role: "Customer Relations",
    bio: "Dedicated to providing attentive support and ensuring every guest feels looked after.",
  },
  {
    id: 5,
    name: "Ketut Agung",
    role: "Activity Coordinator",
    bio: "Specialises in adventure activities and outdoor experiences across Bali.",
  },
  {
    id: 6,
    name: "Made Ayu",
    role: "Cultural Ambassador",
    bio: "Preserves and shares traditional Balinese arts, crafts and ceremonies.",
  },
  {
    id: 7,
    name: "Komang Rai",
    role: "Transport Manager",
    bio: "Manages our fleet of vehicles and ensures safe, comfortable transportation.",
  },
  {
    id: 8,
    name: "Putu Lestari",
    role: "Marketing Director",
    bio: "Connects with travellers worldwide and shares Bali’s stories.",
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");

export default function OurTeamPage() {
  return (
    <>
      <PageHero
        eyebrow="The people behind your journey"
        title="Meet our team"
        subtitle="Passionate locals dedicated to making your Bali experience thoughtful, personal and unforgettable."
        image="/images/philosophy.jpg"
        crumbs={[{ label: "Our team" }]}
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">The heart of Sunya Journeys</div>
              <h2>
                Local knowledge.
                <br />
                Genuine <em>care.</em>
              </h2>
            </div>
            <p>
              Our team is our greatest asset. Every member brings their unique
              expertise, local knowledge and genuine passion for Balinese
              culture.
            </p>
          </div>
          <p className="muted" style={{ maxWidth: 760 }}>
            We’re not just guides — we’re storytellers, cultural ambassadors and
            your friends in Bali. Together, we work to ensure every guest leaves
            with memories that last a lifetime.
          </p>

          <div className="team-grid">
            {teamMembers.map((member) => (
              <div className="team-card" key={member.id}>
                <div className="portrait" aria-hidden="true">
                  {initials(member.name)}
                </div>
                <div className="team-body">
                  <h3>{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <p>{member.bio}</p>
                  <div className="socials">
                    <a href="#" aria-label={`${member.name} on LinkedIn`}>
                      <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                    <a href="#" aria-label={`${member.name} on Instagram`}>
                      <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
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
              <div className="eyebrow">What makes us different</div>
              <h2>
                Local by nature.
                <br />
                Personal by <em>design.</em>
              </h2>
            </div>
            <p>
              The qualities our guests notice most often are the same ones our
              team brings to every journey.
            </p>
          </div>
          <div className="values-grid three">
            <div className="value-card">
              <span className="miniicon">◎</span>
              <h3>Local expertise</h3>
              <p>
                All our team members are born and raised in Bali, bringing
                authentic local knowledge to every journey.
              </p>
            </div>
            <div className="value-card">
              <span className="miniicon">✧</span>
              <h3>Passion for culture</h3>
              <p>
                We are deeply committed to preserving and sharing Balinese
                traditions with respect and authenticity.
              </p>
            </div>
            <div className="value-card">
              <span className="miniicon">◇</span>
              <h3>Personal touch</h3>
              <p>
                We treat every guest like family, creating personal experiences
                and lasting friendships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="eyebrow" style={{ color: "#89714e" }}>
          Join our team
        </div>
        <h2>
          Love Bali?
          <br />
          Share it <em>with others.</em>
        </h2>
        <p>
          We’re always looking for passionate people who want to share the
          island’s beauty with travellers from around the world.
        </p>
        <QuizButton className="btn">
          Start a conversation <span className="arrow">↗</span>
        </QuizButton>
      </section>
    </>
  );
}
