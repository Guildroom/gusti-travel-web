"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import PageHero from "../../components/site/page-hero";
import QuizButton from "../../components/site/quiz-button";
import { tours, tourDetails } from "../../data/tours";
import { wa } from "../../data/sunya";

function fallbackDetail(tour) {
  const totalDays = Math.max(2, Number.parseInt(tour.duration, 10) || 3);
  const middleDays = Array.from(
    { length: Math.max(0, totalDays - 2) },
    (_, index) => ({
      day: `Day ${index + 2}`,
      title: "A day designed around you",
      activities: [
        "Your chosen highlights and local experiences",
        "A flexible lunch stop",
        "Time for photographs and spontaneous discoveries",
      ],
    })
  );

  return {
    ...tour,
    fullDescription: `${tour.description}. This journey is designed as a starting point and will be shaped around your interests, travel dates and preferred pace. Your designer will confirm routes, timings and availability before anything is booked.`,
    highlights: [
      "Private transport and a local guide",
      "A flexible route shaped around your interests",
      "Time to slow down and experience the island",
      "Thoughtful recommendations for dining and free time",
      "Clear inclusions before confirmation",
    ],
    included: [
      "Private transportation",
      "English-speaking local guide",
      "Entrance fees where stated",
      "Drinking water and refreshments",
      "Itinerary planning support",
    ],
    notIncluded: [
      "International flights",
      "Travel insurance",
      "Accommodation unless stated",
      "Personal expenses",
      "Tips and gratuities",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival & first impressions",
        activities: [
          "Meet your guide and settle into the journey",
          "A gentle introduction to the surrounding area",
          "Time to rest or explore at your own pace",
        ],
      },
      ...middleDays,
      {
        day: `Day ${totalDays}`,
        title: "A personal farewell",
        activities: [
          "A final experience, adjusted to your departure plans",
          "Transfer or onward arrangements",
        ],
      },
    ],
  };
}

function TourDetailContent() {
  const searchParams = useSearchParams();
  const tourId = searchParams.get("id");
  const tour = tours.find((item) => item.id.toString() === tourId);

  if (!tour) {
    return (
      <div className="not-found">
        <div>
          <h1>Journey not found</h1>
          <p>The tour you are looking for is no longer available.</p>
          <Link href="/tour" className="btn">
            Back to tours <span className="arrow">↗</span>
          </Link>
        </div>
      </div>
    );
  }

  const foundDetail = tourDetails.find((item) => item.id === tour.id);
  const detail = foundDetail ? { ...tour, ...foundDetail } : fallbackDetail(tour);

  const handleBookNow = () => {
    const message = `Hello Sunya Journeys! I'm interested in the "${tour.name}" journey.\n\nDuration: ${tour.duration}\nIndicative price: ${tour.price}\n\nPlease help me tailor it to my dates and interests.`;
    window.open(wa(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHero
        eyebrow={detail.category}
        title={detail.name}
        subtitle={detail.description}
        image={detail.image}
        crumbs={[{ label: "Tours", href: "/tour" }, { label: detail.name }]}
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
                About this journey
              </div>
              <h2>A considered way to experience Bali.</h2>
              <p>{detail.fullDescription}</p>
            </div>

            <div className="detail-block">
              <h2>Journey highlights</h2>
              <ul className="check-list">
                {detail.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>

            <div className="detail-block">
              <h2>Suggested itinerary</h2>
              <div className="itinerary-list">
                {detail.itinerary.map((day) => (
                  <div className="itinerary-day" key={day.day}>
                    <b>{day.day}</b>
                    <div>
                      <h3>{day.title}</h3>
                      <ul>
                        {day.activities.map((activity) => (
                          <li key={activity}>{activity}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
              <p className="notice">
                Illustrative outline only. Route, travel times, availability and
                price are confirmed with your designer before booking.
              </p>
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
              <div className="eyebrow">Your private journey</div>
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
                Prefer a tailored journey? <span className="arrow">↗</span>
              </QuizButton>
              <p className="notice">
                Every journey is private and tailored. Your designer will confirm
                the final route, inclusions and quotation with you.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default function TourDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="loading-screen">
          <div>
            <div className="spinner" />
            <p>Loading journey details...</p>
          </div>
        </div>
      }
    >
      <TourDetailContent />
    </Suspense>
  );
}
