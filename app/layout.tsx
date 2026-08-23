import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/global/app-state";
import { EnquiryProvider } from "@/components/global/enquiry";
import { Nav } from "@/components/global/nav";
import { Footer } from "@/components/global/footer";
import { BottomNav } from "@/components/global/bottom-nav";
import { Intro } from "@/components/system/intro";
import { Cursor } from "@/components/system/cursor";

const display = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thegurgaon.in"),
  title: {
    default: "THE GURGAON REAL ESTATE — Know Your Address",
    template: "%s · THE GURGAON REAL ESTATE",
  },
  description:
    "A luxury real-estate intelligence and discovery platform dedicated exclusively to Gurgaon — projects, prices, floor plans, developers, micro-markets and THE GURGAON SCORE.",
  keywords: [
    "Gurgaon real estate",
    "Gurugram properties",
    "Golf Course Road projects",
    "Dwarka Expressway projects",
    "luxury apartments Gurgaon",
  ],
  openGraph: {
    type: "website",
    siteName: "THE GURGAON REAL ESTATE",
    title: "THE GURGAON REAL ESTATE — Know Your Address",
    description:
      "The market, right now. Projects, prices and intelligence for Gurgaon's most significant addresses.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="grain font-sans">
        <AppProvider>
          <EnquiryProvider>
            <Intro />
            <Cursor />
            <Nav />
            <main id="main">{children}</main>
            <Footer />
            <BottomNav />
          </EnquiryProvider>
        </AppProvider>
      </body>
    </html>
  );
}
