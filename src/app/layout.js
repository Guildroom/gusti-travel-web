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

export const metadata = {
  title: {
    default: "Sunya Journeys — Bali, personally yours.",
    template: "%s · Sunya Journeys",
  },
  description:
    "Private, thoughtfully designed journeys through Bali. Discover local culture, spiritual traditions, hidden landscapes and adventures at your own pace.",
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
