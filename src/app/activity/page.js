"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PageHero from "../components/site/page-hero";
import { activities } from "../data/activities";

const categories = [
  "All Activities",
  "Water Sports",
  "Cooking",
  "Wellness",
  "Adventure",
  "Cultural",
  "Craft",
];

const durations = [
  "All Durations",
  "1 Hour",
  "2 Hours",
  "3 Hours",
  "4 Hours",
  "Half Day",
  "5 Hours",
];

function ActivityPageContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Activities");
  const [selectedDuration, setSelectedDuration] = useState("All Durations");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredActivities = activities.filter((activity) => {
    const matchesSearch =
      activity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Activities" ||
      activity.category === selectedCategory;
    const matchesDuration =
      selectedDuration === "All Durations" ||
      activity.duration === selectedDuration;

    return matchesSearch && matchesCategory && matchesDuration;
  });

  return (
    <>
      <PageHero
        eyebrow="The activity collection"
        title="Small moments. Lasting memories."
        subtitle="From a quiet morning of yoga to a day on the water, add considered experiences to your private journey — always at your own pace."
        image="/images/experience-ocean.jpg"
        crumbs={[{ label: "Activities" }]}
      />

      <section className="listing-section">
        <div className="wrap">
          <button
            type="button"
            className="filter-toggle"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((current) => !current)}
          >
            <span>Filters</span>
            <span aria-hidden="true">{showFilters ? "−" : "+"}</span>
          </button>

          <div className="catalog-layout">
            <aside className={`filter-panel ${showFilters ? "" : "collapsed"}`}>
              <div className="eyebrow">Shape your days</div>
              <h3>Filters</h3>

              <div className="filter-group">
                <h4>Category</h4>
                <div className="filter-list">
                  {categories.map((category) => (
                    <button
                      type="button"
                      key={category}
                      className={`filter-btn ${
                        selectedCategory === category ? "active" : ""
                      }`}
                      aria-pressed={selectedCategory === category}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h4>Duration</h4>
                <div className="filter-list">
                  {durations.map((duration) => (
                    <button
                      type="button"
                      key={duration}
                      className={`filter-btn ${
                        selectedDuration === duration ? "active" : ""
                      }`}
                      aria-pressed={selectedDuration === duration}
                      onClick={() => setSelectedDuration(duration)}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div>
              <div className="search-row">
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Search activities..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    aria-label="Search activities"
                  />
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>

              <div className="listing-head">
                <h2>Available activities</h2>
                <span className="listing-count">
                  {filteredActivities.length}{" "}
                  {filteredActivities.length === 1 ? "experience" : "experiences"}
                </span>
              </div>

              {filteredActivities.length ? (
                <div className="catalog-grid">
                  {filteredActivities.map((activity) => (
                    <a
                      key={activity.id}
                      href={`/activity/detail?id=${activity.id}`}
                      className="experience"
                    >
                      <div
                        className="card-photo photo"
                        style={{ "--image": `url("${activity.image}")` }}
                        role="img"
                        aria-label={`${activity.name} illustrative imagery`}
                      >
                        <span>{activity.category}</span>
                      </div>
                      <div className="card-body">
                        <div className="eyebrow">
                          {activity.location} · {activity.duration}
                        </div>
                        <h3>{activity.name}</h3>
                        <p>{activity.description}</p>
                        <div className="price-row">
                          <span className="price-tag">
                            {activity.price}
                            <small> per person</small>
                          </span>
                          <span className="card-action">View details ↗</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No activities found</h3>
                  <p>Try a different search, category or duration.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ActivityPage() {
  return (
    <Suspense
      fallback={
        <div className="loading-screen">
          <div>
            <div className="spinner" />
            <p>Loading activities...</p>
          </div>
        </div>
      }
    >
      <ActivityPageContent />
    </Suspense>
  );
}
