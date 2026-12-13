import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { VideoProjectCard } from "@/components/project-card";
import { videoProjects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";
import { WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  path: "/video",
  title: "AI Video Creator & Cinematic AI Portfolio | Ultimate Moxie",
  description: "Explore cinematic AI commercials, AI music videos and short films by Ultimate Moxie, created with visual storytelling, prompt design, image-to-video, Veo, Kling, editing and sound design.",
});

export default function VideoPage() {
  const clientNotes = [
    { name: "Duane Roquemore", location: "United States", note: undefined, quote: "The value for this project was exceptional. I now have an amazing book trailer at a great price to use for my trilogy. I would highly recommend this vendor for your AI book trailer needs!" },
    { name: "Client", location: "Canada", note: "Reviewed on Fiverr as Abraham · Ongoing collaboration", quote: "Working with Abraham has been such a great experience! 💗 He’s talented, creative, patient, and really puts his heart into his work. He listened to all my ideas, paid attention to the little details, and went above and beyond to bring my vision for Dance to My Code to life. What I appreciate most is…" },
    { name: "sterling_code", location: "United Kingdom", note: "Ongoing collaboration", quote: "Great experience working together. I really liked that we tested the idea first before jumping into the full project. The communication was easy, the seller understood the direction quickly, and the final result came out much better than I expected. Definitely looking forward to working on the full video next." },
  ];
  return <>
    <PageHero index="01" eyebrow="AI VIDEO + CREATIVE" title={<>Stories don&apos;t need<br />bigger budgets.<br /><em>They need better ideas.</em></>} copy="AI video production for cinematic commercials, music videos and short films—combining prompt design, image-to-video, editing, visual storytelling and sound design with Veo and Kling." />
    <section className="projects-list shell"><div className="list-heading"><span className="eyebrow">SELECTED FILMS</span><span className="eyebrow">{String(videoProjects.length).padStart(2, "0")} PROJECTS</span></div>{videoProjects.map((project, i) => <Reveal key={project.slug}><VideoProjectCard project={project} index={i} /></Reveal>)}</section>
    <section className="client-notes shell" aria-labelledby="client-notes-title">
      <div className="film-section-heading"><span className="eyebrow">CLIENT NOTES</span><Reveal><h2 id="client-notes-title">The work lands<br />when the <em>story lands.</em></h2></Reveal></div>
      <div className="client-notes-grid">{clientNotes.map((review) => <article key={review.name + review.location}><div><span>★★★★★</span><small>5.0 / 5</small></div><blockquote>“{review.quote}”</blockquote><footer><strong>{review.name}</strong><span>{review.location}</span>{review.note && <small>{review.note}</small>}</footer></article>)}</div>
    </section>
    <section className="service-cta shell">
      <span className="eyebrow">READY TO PRODUCE?</span>
      <h2>Need a cinematic trailer, commercial, or 48-hour launch pack?</h2>
      <div className="service-cta-actions">
        <Link className="pill pill-light" href="/services/ai-launch-pack#book-pack">Book $250 Launch Pack <ArrowRight /></Link>
        <Link className="text-link service-cta-secondary" href="/contact?service=AI+Video+Production#brief">Start a Custom Video Brief <ArrowRight /></Link>
        <a className="text-link service-cta-secondary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowUpRight /></a>
      </div>
    </section>
  </>;
}
