import type { Metadata } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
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
      className={`${archivo.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
