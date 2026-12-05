import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import JourneyProvider from "./components/site/journey-provider";
import Header from "./components/site/header";
import Footer from "./components/site/footer";
import FloatWhatsApp from "./components/site/float-whatsapp";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sunyajourneys.com";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sunya Journeys — Bali, personally yours.",
    template: "%s · Sunya Journeys",
  },
  description:
    "Private, thoughtfully designed journeys through Bali. Discover local culture, spiritual traditions, hidden landscapes and adventures at your own pace.",
  applicationName: "Sunya Journeys",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Sunya Journeys",
    title: "Sunya Journeys — Bali, personally yours.",
    description:
      "Private, thoughtfully designed journeys through Bali. Discover local culture, spiritual traditions, hidden landscapes and adventures at your own pace.",
  },
  twitter: {
    card: "summary",
    title: "Sunya Journeys — Bali, personally yours.",
    description:
      "Private, thoughtfully designed journeys through Bali. Discover local culture, spiritual traditions, hidden landscapes and adventures at your own pace.",
  },
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
};

export const viewport = {
  themeColor: "#f5f0e7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="topline">
          Private journeys · Personally designed · Bali, Indonesia
        </div>
        <JourneyProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <FloatWhatsApp />
        </JourneyProvider>
      </body>
    </html>
  );
}
