import PageHero from "../components/site/page-hero";
import QuizButton from "../components/site/quiz-button";

export const metadata = {
  title: "About us",
};

const values = [
  {
    icon: "◎",
    title: "Authenticity",
    text: "We provide genuine, culturally immersive experiences that showcase the real Bali.",
  },
  {
    icon: "✧",
    title: "Sustainability",
    text: "Committed to eco-friendly practices that protect Bali’s natural environment.",
  },
  {
    icon: "◇",
    title: "Community",
    text: "Supporting local communities through fair employment and charitable initiatives.",
  },
  {
    icon: "○",
    title: "Excellence",
    text: "Delivering exceptional service and unforgettable experiences on every journey.",
  },
];

const reasons = [
  {
    icon: "◈",
    title: "Local expertise",
    text: "Our team consists of local Balinese guides who know the island inside out.",
  },
  {
    icon: "✦",
    title: "Personalised journeys",
    text: "Every journey is shaped around your interests, pace and travel style.",
  },
  {
    icon: "◇",
    title: "Best value",
    text: "Competitive pricing with transparent costs and no hidden fees.",
  },
  {
    icon: "◎",
    title: "Safety first",
    text: "Licensed guides, insured vehicles and adherence to all safety protocols.",
  },
  {
    icon: "✧",
    title: "Personal support",
    text: "Attentive support before, during and after your journey.",
  },
  {
    icon: "○",
    title: "Trusted service",
    text: "Thousands of travellers have trusted us with their Bali journey.",
  },
];

export default function AboutUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="About Sunya Journeys"
        subtitle="Your gateway to authentic Balinese experiences — private journeys shaped with care, curiosity and respect for the island."
        image="/images/experience-culture.jpg"
        crumbs={[{ label: "About us" }]}
      />

      <section className="section">
        <div className="wrap story-grid">
          <div className="story-copy">
            <div className="eyebrow">A different way to discover Bali</div>
            <h2>
              Rooted here.
              <br />
              Designed <em>around you.</em>
            </h2>
            <p>
              Founded in 2015, Sunya Journeys was born from a deep love for Bali
              and a desire to share its beauty with the world. What started as a
              small family business has grown into a trusted name in private
              travel.
            </p>
            <p>
              We believe that travel should be more than just visiting places —
              it should be about creating meaningful connections with local
              culture, nature and communities. Every journey we offer is
              carefully designed to provide authentic experiences while
              respecting and preserving Bali’s unique heritage.
            </p>
            <p>
              Our commitment goes beyond tourism. Through the Sunya Foundation,
              we reinvest 10% of our profits back into local communities,
              supporting education, environmental conservation and cultural
              preservation initiatives.
            </p>
            <QuizButton className="textlink">
              Start a conversation <span className="arrow">↗</span>
            </QuizButton>
          </div>
          <div
            className="story-image photo"
            role="img"
            aria-label="Bali-inspired cultural landscape"
          >
            <div className="stamp">
              <span>
                ROOTED IN<b>Bali.</b> MADE FOR YOU
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#ece5d8" }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">What guides us</div>
              <h2>
                Our core <em>values.</em>
              </h2>
            </div>
            <p>
              The principles behind every route, every introduction and every
              detail of your journey.
            </p>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <div className="value-card" key={value.title}>
                <span className="miniicon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Why travel with us</div>
              <h2>
                Considered from
                <br />
                the very <em>first conversation.</em>
              </h2>
            </div>
            <p>
              A local team, a flexible approach and a genuine commitment to
              doing things thoughtfully.
            </p>
          </div>
          <div className="values-grid three">
            {reasons.map((reason) => (
              <div className="value-card" key={reason.title}>
                <span className="miniicon">{reason.icon}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="wrap">
          <h2>Our journey in numbers</h2>
          <div className="stats-grid">
            <div className="stat">
              <b>10+</b>
              <span>Years of experience</span>
            </div>
            <div className="stat">
              <b>50K+</b>
              <span>Happy travellers</span>
            </div>
            <div className="stat">
              <b>200+</b>
              <span>Journey ideas</span>
            </div>
            <div className="stat">
              <b>98%</b>
              <span>Satisfaction rate</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Certified & trusted</div>
              <h2>
                Care you can <em>count on.</em>
              </h2>
            </div>
          </div>
          <div className="cert-grid">
            <div className="cert-card">
              <span className="miniicon">✦</span>
              <span>Licensed Tour Operator</span>
            </div>
            <div className="cert-card">
              <span className="miniicon">◇</span>
              <span>Eco-Tourism Certified</span>
            </div>
            <div className="cert-card">
              <span className="miniicon">◎</span>
              <span>Safety Compliant</span>
            </div>
            <div className="cert-card">
              <span className="miniicon">✧</span>
              <span>Award Winning</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-cta">
        <div className="eyebrow" style={{ color: "#89714e" }}>
          Your Bali begins here
        </div>
        <h2>
          Ready to start your
          <br />
          Bali journey?
        </h2>
        <p>Let us help you create memories that will last a lifetime.</p>
        <QuizButton className="btn">
          Design my private journey <span className="arrow">↗</span>
        </QuizButton>
      </section>
    </>
  );
}
