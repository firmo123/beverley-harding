import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Beverley Harding | Operations Partner for Founder-Led Businesses",
  description:
    "Strategic operations partner helping growing founder-led businesses build calm, structured operations so you can lead instead of hold it all.",
  openGraph: {
    title: "Beverley Harding | Operations Partner for Founder-Led Businesses",
    description:
      "Strategic operations partner helping growing founder-led businesses build calm, structured operations so you can lead instead of hold it all.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${instrumentSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
