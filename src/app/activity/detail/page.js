"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import PageHero from "../../components/site/page-hero";
import QuizButton from "../../components/site/quiz-button";
import { activities, activityDetails } from "../../data/activities";
import { wa } from "../../data/sunya";

function fallbackDetail(activity) {
  return {
    ...activity,
    fullDescription: `${activity.description}. This experience can be arranged privately as part of your wider journey, with timing and logistics adapted to your preferences.`,
    highlights: [
      "A private, thoughtfully arranged experience",
      "Local guidance and genuine hospitality",
      "Time to enjoy the moment without rushing",
      "Flexible timing around your journey",
      "Clear inclusions before confirmation",
    ],
    included: [
      "Experience arrangements",
      "Local instructor or guide",
      "Equipment where required",
      "Drinking water and refreshments",
      "Planning support from your designer",
    ],
    notIncluded: [
      "Hotel pickup unless stated",
      "Personal expenses",
      "Travel insurance",
      "Tips and gratuities",
    ],
    schedule: [
      { time: "Start", activity: "Meet your local host and settle in" },
      { time: "During", activity: "Enjoy the experience at a relaxed pace" },
      { time: "End", activity: "Time for questions, photographs and onward plans" },
    ],
  };
}

function ActivityDetailContent() {
  const searchParams = useSearchParams();
  const activityId = searchParams.get("id");
  const activity = activities.find((item) => item.id.toString() === activityId);

  if (!activity) {
    return (
      <div className="not-found">
        <div>
          <h1>Activity not found</h1>
          <p>The experience you are looking for is no longer available.</p>
          <Link href="/activity" className="btn">
            Back to activities <span className="arrow">↗</span>
          </Link>
        </div>
      </div>
    );
  }

  const foundDetail = activityDetails.find(
    (item) => item.id === activity.id
  );
  const detail = foundDetail
    ? { ...activity, ...foundDetail }
    : fallbackDetail(activity);

  const handleBookNow = () => {
    const message = `Hello Sunya Journeys! I'm interested in the "${activity.name}" experience.\n\nDuration: ${activity.duration}\nIndicative price: ${activity.price}\n\nPlease help me add it to a private journey.`;
    window.open(wa(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        eyebrow={detail.category}
        title={detail.name}
        subtitle={detail.description}
        image={detail.image}
        crumbs={[
          { label: "Activities", href: "/activity" },
          { label: detail.name },
        ]}
        className="detail-hero"
      >
        <div className="detail-facts">
          <span>◈ {detail.location}</span>
          <span>◷ {detail.duration}</span>
          <span>✧ {detail.category}</span>
        </div>
      </PageHero>

      <section>
        <div className="wrap detail-layout">
          <div className="detail-flow">
            <div
              className="detail-image photo"
              style={{ "--image": `url("${detail.image}")` }}
              role="img"
              aria-label={`${detail.name} illustrative imagery`}
            />

            <div className="detail-block">
              <div className="eyebrow" style={{ color: "#89714e", marginBottom: 12 }}>
                About this experience
              </div>
              <h2>A considered addition to your journey.</h2>
              <p>{detail.fullDescription}</p>
            </div>

            <div className="detail-block">
              <h2>Activity highlights</h2>
              <ul className="check-list">
                {detail.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>Sample timing</h2>
              <div className="schedule-list">
                {detail.schedule.map((item, index) => (
                  <div className="schedule-row" key={`${item.time}-${index}`}>
                    <b>{item.time}</b>
                    <span>{item.activity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-block">
              <h2>What’s included</h2>
              <div className="detail-lists">
                <div>
                  <h3>Included</h3>
                  <ul className="check-list">
                    {detail.included.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Not included</h3>
                  <ul className="x-list">
                    {detail.notIncluded.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <aside>
            <div className="booking-card">
              <div className="eyebrow">Add to your journey</div>
              <div className="booking-price">
                {detail.price}
                <small>per person · indicative</small>
              </div>
              <div className="booking-rows">
                <div className="booking-row">
                  <span>Duration</span>
                  <span>{detail.duration}</span>
                </div>
                <div className="booking-row">
                  <span>Area</span>
                  <span>{detail.location}</span>
                </div>
                <div className="booking-row">
                  <span>Style</span>
                  <span>{detail.category}</span>
                </div>
              </div>
              <button type="button" className="btn" onClick={handleBookNow}>
                Enquire on WhatsApp <span className="arrow">↗</span>
              </button>
              <QuizButton className="textlink" style={{ marginTop: 18 }}>
                Plan it into a journey <span className="arrow">↗</span>
              </QuizButton>
              <p className="notice">
                Available arrangements vary by season and location. Your
                designer will confirm timing and availability with you.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function ActivityDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="loading-screen">
          <div>
            <div className="spinner" />
            <p>Loading activity details...</p>
          </div>
        </div>
      }
    >
      <ActivityDetailContent />
    </Suspense>
  );
}
