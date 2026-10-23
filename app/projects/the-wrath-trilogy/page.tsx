import type { Metadata } from "next";
import { FilmCaseStudyPage } from "@/components/film-case-study";
import { wrathTrilogy } from "@/data/film-case-studies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/projects/the-wrath-trilogy",
  title: "The Wrath Trilogy — Cinematic AI Book Trailer | Ultimate Moxie",
  description: "A film-director case study for The Wrath Trilogy, translating post-apocalyptic prose and supplied references into a grounded cinematic AI book trailer.",
});

export default function TheWrathTrilogyPage() {
  return <FilmCaseStudyPage project={wrathTrilogy} />;
}
