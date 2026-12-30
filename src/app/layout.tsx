import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Rivera — Web / Frontend Developer",
  description:
    "Web / Frontend Developer building fast, production-ready websites and interactive web platforms with React, Next.js, and TypeScript.",
};

export const viewport: Viewport = {
  themeColor: "#17191c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="is-winter min-h-full flex flex-col">{children}</body>
    </html>
  );
}
