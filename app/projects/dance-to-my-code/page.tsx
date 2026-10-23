import type { Metadata } from "next";
import { FilmCaseStudyPage } from "@/components/film-case-study";
import { danceToMyCode } from "@/data/film-case-studies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/projects/dance-to-my-code",
  title: "Dance to My Code — Cinematic AI Trailer | Ultimate Moxie",
  description: "A film-director case study for Dance to My Code, a cinematic AI romantic-drama trailer set between Andalusian flamenco and an AI motion-capture studio.",
});

export default function DanceToMyCodePage() {
  return <FilmCaseStudyPage project={danceToMyCode} />;
}
