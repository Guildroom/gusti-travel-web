export default function manifest() {
  return {
    name: "Sunya Journeys",
    short_name: "Sunya",
    description:
      "Private, thoughtfully designed journeys through Bali, Indonesia.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f0e7",
    theme_color: "#282e25",
    lang: "en",
    categories: ["travel", "lifestyle"],
    icons: [
      {
        src: "/icons/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icons/icon-96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        src: "/icons/icon-144.png",
        sizes: "144x144",
        type: "image/png",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
