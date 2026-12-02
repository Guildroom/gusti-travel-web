"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PageHero from "../components/site/page-hero";
import { tours } from "../data/tours";

const categories = [
  "All Tours",
  "Spiritual Healing",
  "Cultural",
  "Nature & Adventure",
  "Honeymoon",
  "Instagram Tour",
  "Family Tour",
  "Foodie Tour",
  "Complete Bali",
  "Hidden Bali Tour",
  "Ocean Tour",
];

const durations = [
  "All Durations",
  "2 Days",
  "3 Days",
  "4 Days",
  "5 Days",
  "7 Days",
];

function TourPageContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Tours");
  const [selectedDuration, setSelectedDuration] = useState("All Durations");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filteredTours = tours.filter((tour) => {
    const matchesSearch =
      tour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All Tours" || tour.category === selectedCategory;
    const matchesDuration =
      selectedDuration === "All Durations" ||
      tour.duration === selectedDuration;

    return matchesSearch && matchesCategory && matchesDuration;
  });

  return (
    <>
      <PageHero
        eyebrow="The collection"
        title="Private journeys, personally designed."
        subtitle="Start with a theme, a feeling or a place you have always wanted to see. Every route can be shaped around your own pace and interests."
        image="/images/hero-bali.jpg"
        crumbs={[{ label: "Tours" }]}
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
              <div className="eyebrow">Refine your journey</div>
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
                    placeholder="Search tours..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    aria-label="Search tours"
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
                <h2>Available tours</h2>
                <span className="listing-count">
                  {filteredTours.length}{" "}
                  {filteredTours.length === 1 ? "journey" : "journeys"}
                </span>
              </div>

              {filteredTours.length ? (
                <div className="catalog-grid">
                  {filteredTours.map((tour) => (
                    <a
                      key={tour.id}
                      href={`/tour/detail?id=${tour.id}`}
                      className="experience"
                    >
                      <div
                        className="card-photo photo"
                        style={{ "--image": `url("${tour.image}")` }}
                        role="img"
                        aria-label={`${tour.name} illustrative imagery`}
                      >
                        <span>{tour.category}</span>
                      </div>
                      <div className="card-body">
                        <div className="eyebrow">
                          {tour.location} · {tour.duration}
                        </div>
                        <h3>{tour.name}</h3>
                        <p>{tour.description}</p>
                        <div className="price-row">
                          <span className="price-tag">
                            {tour.price}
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
                  <h3>No journeys found</h3>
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

export default function TourPage() {
  return (
    <Suspense
      fallback={
        <div className="loading-screen">
          <div>
            <div className="spinner" />
            <p>Loading tours...</p>
          </div>
        </div>
      }
    >
      <TourPageContent />
    </Suspense>
  );
}
