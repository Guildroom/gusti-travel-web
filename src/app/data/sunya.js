export const WHATSAPP = "6282235274223";

export const wa = (message) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

export const initialMessage =
  "Hello Sunya Journeys! I would like to know more about a private Bali journey.";

export const experiences = [
  {
    id: "culture",
    tag: "01 / Culture & heritage",
    name: "Roots of Bali",
    badge: "Local immersion",
    desc: "Meet local artisans, enter village life and discover the stories behind Balinese traditions.",
    area: "Villages & central Bali",
    image: "/images/experience-culture.jpg",
    items: [
      "Traditional market and Balinese cooking",
      "Artisan workshop or family-hosted visit",
      "Village life, temple etiquette and local storytelling",
    ],
    days: [
      "Village life & local artisans",
      "Balinese cooking and market discovery",
      "Heritage, temple etiquette & traditional craft",
    ],
  },
  {
    id: "spirit",
    tag: "02 / Spiritual & wellness",
    name: "The Inner Journey",
    badge: "Mindful discovery",
    desc: "Make space for reflection through sacred traditions, water blessings and moments of stillness.",
    area: "Central & northern Bali",
    image: "/images/experience-spirit.jpg",
    items: [
      "Melukat water purification, subject to local guidance",
      "Temple visit with cultural interpretation",
      "Gentle yoga, meditation or wellness experience",
    ],
    days: [
      "Sacred traditions & guided temple discovery",
      "Water blessing & a quiet reflective afternoon",
      "Mindful nature walk and optional wellness",
    ],
  },
  {
    id: "adventure",
    tag: "03 / Nature & adventure",
    name: "Bali Untamed",
    badge: "Off the beaten path",
    desc: "Find waterfalls, forest trails, volcanic landscapes and the wilder side of the island.",
    area: "Highlands & northern Bali",
    image: "/images/experience-adventure.jpg",
    items: [
      "Waterfalls and scenic forest trails",
      "Volcanic landscape or suitable guided trek",
      "Rice terraces and hidden natural landscapes",
    ],
    days: [
      "Highland landscapes & rice terraces",
      "Waterfall discovery with a local guide",
      "Optional sunrise trek or scenic nature route",
    ],
  },
  {
    id: "social",
    tag: "04 / Photography & lifestyle",
    name: "Bali in Frames",
    badge: "Instagram journey",
    desc: "A stylish, unhurried route through striking landscapes, creative cafés and photo-worthy moments.",
    area: "Central, east & south Bali",
    image: "/images/experience-social.jpg",
    items: [
      "Scenic viewpoints and architecture",
      "Golden-hour photography stops",
      "Creative cafés and lifestyle experiences",
    ],
    days: [
      "Iconic landscapes & golden-hour photographs",
      "Creative cafés and scenic architectural stops",
      "Photo-led coastal or countryside discovery",
    ],
  },
  {
    id: "slow",
    tag: "05 / Slow travel & romance",
    name: "The Art of Slow",
    badge: "Rest & connection",
    desc: "Intimate discoveries, gentle days, local flavours and time to be together without rushing.",
    area: "Countryside & quiet coast",
    image: "/images/experience-slow.jpg",
    items: [
      "Slow village walks and seasonal food",
      "Private dining arrangements where available",
      "Gentle scenic drives and free time",
    ],
    days: [
      "Slow countryside exploration & local lunch",
      "Quiet coastal discovery and time to unwind",
      "Seasonal flavours and a personalised gentle day",
    ],
  },
  {
    id: "ocean",
    tag: "06 / Ocean & coast",
    name: "Where Bali Meets the Sea",
    badge: "Coastal discovery",
    desc: "Explore Bali’s marine landscapes, coastal villages and beautiful stretches of shoreline.",
    area: "East & northern coast",
    image: "/images/experience-ocean.jpg",
    items: [
      "Guided snorkelling if conditions permit",
      "Coastal villages and seafront lunch",
      "Sunset or shoreline discovery",
    ],
    days: [
      "Coastal villages & ocean scenery",
      "Optional guided snorkelling, weather permitting",
      "Quiet beaches and local seafood or dietary alternatives",
    ],
  },
];

const q = (label, help, options, multi = false) => ({
  label,
  help,
  options,
  multi,
});

export const questions = [
  q(
    "How long would you like to explore?",
    "Choose the number of days you would like us to design.",
    [
      ["1", "1 day", "A private day experience"],
      ["3", "3 days", "A short escape"],
      ["5", "5 days", "A deeper discovery"],
      ["7", "7 days", "A full week in Bali"],
      ["10", "10 days", "Time to go beyond the usual"],
      ["12", "12 days", "A more immersive journey"],
      ["14", "14 days or more", "Explore without rushing"],
    ]
  ),
  q(
    "Who is travelling with you?",
    "We tailor the journey to your own private group.",
    [
      ["Solo", "Solo traveller", "Just me"],
      ["Couple", "Couple", "Two people"],
      ["Family", "Family", "Travelling with children or relatives"],
      ["Friends", "Friends", "A private group"],
      ["Other", "Other / not decided", "We can discuss this together"],
    ]
  ),
  q(
    "What draws you to Bali?",
    "Select as many interests as you like.",
    experiences.map((e) => [e.id, e.name, e.tag.split("/ ")[1]]),
    true
  ),
  q(
    "What pace feels right for you?",
    "There is no need to see everything at once.",
    [
      ["Slow", "Slow & relaxed", "Room for rest and spontaneous moments"],
      ["Balanced", "Balanced discovery", "A mix of experiences and downtime"],
      ["Active", "Active & immersive", "More activities and full days"],
    ]
  ),
  q(
    "What level of service do you prefer?",
    "All options are private; we adapt comfort and service to your preferences.",
    [
      ["Essential", "Private essentials", "Comfortable transport and curated experiences"],
      ["Signature", "Sunya Signature", "Elevated comfort and thoughtful personal touches"],
      ["Elevated", "Elevated private", "Premium arrangements and bespoke details"],
    ]
  ),
  q(
    "What is your approximate budget?",
    "Indicative budget for touring per person, per day (USD). Excludes hotels and flights; not a quote.",
    [
      ["Under $150", "Under $150", "Flexible, value-conscious private travel"],
      ["$150–250", "$150–250", "Premium comfort and experiences"],
      ["$250–400", "$250–400", "More exclusive arrangements"],
      ["$400+", "$400+", "Open to exceptional experiences"],
      ["Discuss", "Let’s discuss", "I prefer a tailored proposal"],
    ]
  ),
  q(
    "When are you planning to visit?",
    "Choose a general timeframe. Exact dates can be shared with your designer.",
    [
      ["Within 1 month", "Within 1 month", "Planning soon"],
      ["1–3 months", "In 1–3 months", ""],
      ["3–6 months", "In 3–6 months", ""],
      ["6+ months", "In 6 months or more", ""],
      ["Flexible", "Not decided yet", "Just exploring"],
    ]
  ),
];

export function planDays(count, selected, pace) {
  const arr = [];
  const themes = selected
    .map((id) => experiences.find((e) => e.id === id))
    .filter(Boolean);
  const used = {};
  for (let i = 0; i < count; i++) {
    if (count >= 5 && pace === "Slow" && (i === 2 || i === 5 || i === 8 || i === 11)) {
      arr.push([
        "A slower day, your way",
        "Rest, a gentle local experience or independent time.",
      ]);
      continue;
    }
    if (count >= 7 && i === count - 1) {
      arr.push([
        "A personal farewell",
        "One final experience or an easy day, adjusted to your departure plans.",
      ]);
      continue;
    }
    const e = themes[i % themes.length] || experiences[0];
    const n = used[e.id] || 0;
    used[e.id] = n + 1;
    arr.push([
      e.days[n % e.days.length],
      `${e.area} · ${
        pace === "Active"
          ? "Optional additional activity"
          : pace === "Slow"
            ? "Gentle pacing"
            : "Balanced pacing"
      }`,
    ]);
  }
  return arr;
}

export function resultData(answers) {
  const ids = answers[2] || ["culture"];
  const themes = ids
    .map((id) => experiences.find((e) => e.id === id))
    .filter(Boolean);
  const count = Number(answers[0]?.[0] || "7");
  const pace = answers[3]?.[0] || "Balanced";
  return {
    count,
    pace,
    themes,
    days: planDays(count, ids, pace),
    group: answers[1]?.[0],
    comfort: answers[4]?.[0],
    budget: answers[5]?.[0],
    when: answers[6]?.[0],
  };
}

export function summaryText(answers, name, notes) {
  const r = resultData(answers);
  return `Hello Sunya Journeys! I'd like to discuss a private Bali journey.\n\n${
    name ? "Name: " + name + "\n" : ""
  }Duration: ${r.count === 14 ? "14+" : r.count} ${
    r.count === 1 ? "day" : "days"
  }\nParty: ${r.group}\nInterests: ${r.themes
    .map((t) => t.name)
    .join(", ")}\nPace: ${r.pace}\nService: ${r.comfort}\nTouring budget/person/day (USD): ${
    r.budget
  }\nTravel timeframe: ${r.when}\n${notes ? "Notes: " + notes + "\n" : ""}\nSuggested itinerary (subject to review):\n${r.days
    .map((d, i) => `Day ${i + 1}: ${d[0]}`)
    .join("\n")}\n\nPlease help me refine the itinerary and provide a quotation.`;
}
