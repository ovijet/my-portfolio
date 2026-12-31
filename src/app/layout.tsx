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
  title: {
    default: "Ovijit Halder — Full Stack & MERN Stack Developer",
    template: "%s | Ovijit Halder",
  },
  description:
    "Ovijit Halder — Full Stack & MERN Stack Developer building scalable end-to-end web applications with MongoDB, Express.js, React, Next.js, Node.js, and TypeScript.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b111e" },
    { media: "(prefers-color-scheme: light)", color: "#f6f9fc" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-palette="glacier"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans tracking-[-0.005em] leading-[1.65] bg-page text-slate-900 dark:text-[#f1f5f9] selection:bg-brand selection:text-brand-ink caret-brand transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
