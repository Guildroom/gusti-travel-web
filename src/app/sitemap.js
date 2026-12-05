import { experiences } from "./data/sunya";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sunyajourneys.com"
).replace(/\/$/, "");

export default function sitemap() {
  const lastModified = new Date();

  const routes = [
    { path: "", changeFrequency: "weekly", priority: 1 },
    { path: "/experiences", changeFrequency: "weekly", priority: 0.9 },
    ...experiences.map((experience) => ({
      path: `/experiences/${experience.id}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    { path: "/tour", changeFrequency: "weekly", priority: 0.9 },
    { path: "/activity", changeFrequency: "weekly", priority: 0.9 },
    { path: "/about-us", changeFrequency: "monthly", priority: 0.6 },
    { path: "/our-team", changeFrequency: "monthly", priority: 0.6 },
    { path: "/Gusti-Foundation", changeFrequency: "monthly", priority: 0.6 },
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
