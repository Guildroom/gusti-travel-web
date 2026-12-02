import ExperienceCollection from "./components/home/experience-collection";
import QuizButton from "./components/site/quiz-button";

export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div
          className="hero-bg photo"
          role="img"
          aria-label="Tropical landscape, Bali-inspired imagery"
        />
        <div className="wrap hero-content">
          <div className="eyebrow">Beyond the ordinary · Bali</div>
          <h1>
            Bali, personally
            <br />
            <em>yours.</em>
          </h1>
          <p>
            Private journeys shaped around who you are. Discover the island
            through its people, sacred traditions, wild landscapes and the
            moments in between.
          </p>
          <div className="hero-actions">
            <QuizButton className="btn light">
              Find your Bali <span className="arrow">↗</span>
            </QuizButton>
            <a className="textlink" href="#experiences">
              Explore experiences <span className="arrow">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>Travel with intention</span>
          <span>01 / A different way to discover Bali</span>
        </div>
      </section>

      <div className="trust">
        <div className="wrap trustin">
          <div>
            <span className="miniicon">◎</span> Always private
          </div>
          <div>
            <span className="miniicon">✧</span> Thoughtfully tailored
          </div>
          <div>
            <span className="miniicon">◇</span> Local perspectives
          </div>
          <div>
            <span className="miniicon">○</span> Personal attention
          </div>
        </div>
      </div>

      <section className="section" id="philosophy">
        <div className="wrap intro">
          <div>
            <div className="eyebrow">The Sunya way</div>
            <h2>
              Less following.
              <br />
              More <em>belonging.</em>
            </h2>
            <p>
              There is no single way to experience Bali. Perhaps yours is a
              quiet morning in a village, a conversation with a local artisan, a
              waterfall beyond the usual trail, or an afternoon made for
              beautiful photographs.
            </p>
            <p>
              We bring together the warmth of local hospitality and the ease of
              a carefully planned private journey. Your interests set the
              direction; our attention to detail makes it effortless.
            </p>
            <QuizButton className="textlink">
              Let us get to know you <span className="arrow">↗</span>
            </QuizButton>
          </div>
          <div
            className="intro-photo photo"
            role="img"
            aria-label="Bali-inspired landscape"
          >
            <div className="stamp">
              <span>
                DESIGNED FOR<b>you.</b> NOT THE CROWD
              </span>
            </div>
          </div>
        </div>
      </section>

      <ExperienceCollection />

      <section className="section quiztease" id="journey">
        <div className="wrap">
          <div>
            <div className="eyebrow">Your personal journey designer</div>
            <h2>
              What kind of Bali
              <br />
              is <em>calling you?</em>
            </h2>
            <p>
              Tell us what you love, how long you have, and how you like to
              travel. In a few simple steps, discover a personalised starting
              point for your private Bali journey.
            </p>
            <QuizButton className="btn light">
              Start my journey <span className="arrow">↗</span>
            </QuizButton>
            <p style={{ fontSize: 11, margin: "13px 0 0" }}>
              Around 2 minutes · No booking commitment
            </p>
          </div>
          <div className="preview-quiz">
            <div className="progress-meta">
              <span>Your Bali profile</span>
              <span>01 / 07</span>
            </div>
            <div className="tiny-progress" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <h3>
              How long would you
              <br />
              like to explore?
            </h3>
            <div className="sample-option">
              One unforgettable day <span className="circle" />
            </div>
            <div className="sample-option selected">
              5–7 days of discovery <span className="circle" />
            </div>
            <div className="sample-option">
              10–14 days, unhurried <span className="circle" />
            </div>
            <QuizButton className="btn">
              Begin the quiz <span className="arrow">→</span>
            </QuizButton>
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Simple by design</div>
              <h2>
                From curiosity
                <br />
                to <em>your journey.</em>
              </h2>
            </div>
            <p>
              Personal service begins before you arrive. A real conversation
              turns your ideas into a thoughtfully considered itinerary.
            </p>
          </div>
          <div className="howgrid">
            <div className="howitem">
              <span className="number">01.</span>
              <h3>Tell us your story</h3>
              <p>
                Take the interactive quiz. Choose your interests, travel dates,
                pace and preferred level of comfort.
              </p>
            </div>
            <div className="howitem">
              <span className="number">02.</span>
              <h3>Co-create your itinerary</h3>
              <p>
                Share your travel profile with our team. Together we refine the
                route, experiences, logistics and quotation.
              </p>
            </div>
            <div className="howitem">
              <span className="number">03.</span>
              <h3>Travel effortlessly</h3>
              <p>
                Once confirmed, enjoy a private journey arranged around you,
                with attentive local support along the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="promise">
        <div
          className="photo"
          role="img"
          aria-label="Tropical Bali-inspired scenery"
        />
        <div className="promise-content">
          <div className="eyebrow">Quiet luxury, genuine connection</div>
          <h2>
            The details make
            <br />
            the difference.
          </h2>
          <p>
            Premium travel should feel personal, never impersonal. We focus on
            meaningful experiences, comfortable logistics and thoughtful service
            — without unnecessary extravagance.
          </p>
          <div className="checks">
            <div>Private transport and guide arrangements</div>
            <div>Locally rooted experiences, respectfully organised</div>
            <div>Flexible pacing and personal preferences</div>
            <div>Clear inclusions and a tailored quotation</div>
          </div>
          <QuizButton className="textlink">
            Make Bali yours <span className="arrow">↗</span>
          </QuizButton>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap faq">
          <div
            className="eyebrow"
            style={{ textAlign: "center", color: "#89714e", marginBottom: 13 }}
          >
            Good to know
          </div>
          <h2>Before we begin.</h2>
          <details>
            <summary>Are all journeys private?</summary>
            <p>
              Our concept is private travel for your own party, not a shared
              group tour. Some venues and cultural sites are public; exclusive
              access, where available, is arranged separately.
            </p>
          </details>
          <details>
            <summary>Can I combine different travel themes?</summary>
            <p>
              Absolutely. Combine culture, spiritual traditions, adventure,
              photography, ocean experiences and slower days. The quiz lets you
              select several interests.
            </p>
          </details>
          <details>
            <summary>Are hotels included?</summary>
            <p>
              Accommodation is not included in the standard Sunya Journeys
              concept. We can suggest suitable areas and hotels for you to book
              separately. The final quotation will clearly state all inclusions
              and exclusions.
            </p>
          </details>
          <details>
            <summary>How much does a private journey cost?</summary>
            <p>
              Pricing depends on your group size, duration, activities and
              transport preferences. We prepare a personalised quotation after
              discussing your travel profile. The quiz budget is a preference,
              not a booking price.
            </p>
          </details>
          <details>
            <summary>
              Can I travel with children or request a gentler itinerary?
            </summary>
            <p>
              Yes. Tell us your group composition, accessibility needs and
              preferred pace. We will review activity suitability, travel times
              and any special requirements before confirmation.
            </p>
          </details>
          <details>
            <summary>
              How are spiritual and cultural experiences arranged?
            </summary>
            <p>
              With respect for local customs, community permissions, dress codes
              and the availability of hosts. Participation is always optional;
              spiritual experiences are not medical treatments.
            </p>
          </details>
        </div>
      </section>

      <section className="finalcta">
        <div className="eyebrow" style={{ color: "#89714e" }}>
          Your Bali begins here
        </div>
        <h2>
          Every journey starts
          <br />
          with a conversation.
        </h2>
        <p>
          Let us discover what a truly personal Bali experience means to you.
        </p>
        <QuizButton className="btn">
          Design my private journey <span className="arrow">↗</span>
        </QuizButton>
      </section>
    </>
  );
}
