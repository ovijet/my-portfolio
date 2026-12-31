import type { Metadata } from "next";
import { SnowfallBackground } from "@/components/background/SnowfallBackground";
import { NotFoundView } from "@/components/not-found/NotFoundView";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Ovijit Halder",
  description: "The requested page could not be found on Ovijit Halder's portfolio.",
};

export default function NotFound() {
  return (
    <>
      <SnowfallBackground />
      <NotFoundView />
    </>
  );
}

