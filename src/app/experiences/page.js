import PageHero from "../components/site/page-hero";
import QuizButton from "../components/site/quiz-button";
import ExperienceCollection from "../components/home/experience-collection";

export const metadata = {
  title: "Experiences",
  description:
    "Explore six private Bali experience themes — culture, spiritual traditions, adventure, photography, slow travel and the ocean.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="The Sunya collection"
        title="Experiences that stay with you."
        subtitle="Six ways into the island — each one a starting point for a private journey shaped around your interests, pace and curiosity."
        image="/images/experience-social.jpg"
        imageAlt="Bali coastline and cliffs"
        crumbs={[{ label: "Experiences" }]}
      />

      <ExperienceCollection />

      <section className="page-cta">
        <div className="eyebrow" style={{ color: "#89714e" }}>
          Not sure where to begin?
        </div>
        <h2>
          Let us find the Bali
          <br />
          that is <em>calling you.</em>
        </h2>
        <p>
          Answer a few simple questions and we will suggest a personal starting
          point for your journey.
        </p>
        <QuizButton className="btn">
          Design my journey <span className="arrow">↗</span>
        </QuizButton>
      </section>
    </>
  );
}
