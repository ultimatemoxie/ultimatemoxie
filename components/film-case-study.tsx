import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { Reveal } from "@/components/reveal";
import type { FilmCaseStudy } from "@/data/film-case-studies";
import { WHATSAPP_URL } from "@/lib/site";

const danceDialogue = [
  "You watch me a lot.",
  "It’s my job.",
  "Still just doing your job?",
  "You don’t know him like I do.",
  "Because this is a bad idea.",
  "Then stop trying to calculate it.",
  "Your choice.",
];

export function FilmCaseStudyPage({ project }: { project: FilmCaseStudy }) {
  const isDance = project.slug === "dance-to-my-code";
  const relatedHref = isDance ? "/projects/the-wrath-trilogy" : "/projects/dance-to-my-code";
  const relatedTitle = isDance ? "The Wrath Trilogy" : "Dance to My Code";

  return (
    <>
      <section className={`film-hero film-${project.slug} shell`}>
        <div className="film-hero-meta eyebrow"><span>AI FILM DIRECTION</span><span>{project.subtitle}</span></div>
        <Reveal><h1>{project.title}</h1></Reveal>
        <div className="film-hero-bottom"><p>{project.hook}</p><span>{project.genre}</span></div>
      </section>

      <section className="film-player shell" aria-labelledby={`${project.slug}-trailer`}>
        <h2 id={`${project.slug}-trailer`} className="sr-only">Watch {project.title}</h2>
        <video src={project.videoSrc} controls playsInline preload="metadata" poster={project.poster} aria-label={`${project.title} cinematic trailer`} />
      </section>

      <section className="film-overview shell">
        <div className="film-section-heading"><span className="eyebrow">01 · THE FILM</span><Reveal><h2>From source material<br />to <em>cinematic language.</em></h2></Reveal></div>
        <div className="film-overview-grid">
          <div className="film-overview-copy">{project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <dl className="film-meta">
            <div><dt>Project type</dt><dd>{project.category}</dd></div>
            <div><dt>Format</dt><dd>{project.format}</dd></div>
            {project.runtime && <div><dt>Runtime</dt><dd>{project.runtime}</dd></div>}
            {project.setting && <div><dt>Setting</dt><dd>{project.setting}</dd></div>}
            {project.purpose && <div><dt>Purpose</dt><dd>{project.purpose}</dd></div>}
            {project.client && <div><dt>Client</dt><dd>{project.client}</dd></div>}
          </dl>
        </div>
      </section>

      <section className="film-role shell">
        <span className="eyebrow">02 · MY ROLE</span>
        <div>{project.roles.map((role, index) => <span key={role}><i>{String(index + 1).padStart(2, "0")}</i>{role}</span>)}</div>
      </section>

      <section className="film-challenge shell">
        <span className="eyebrow">03 · CORE CHALLENGE</span>
        <Reveal><h2>{project.challenge}</h2></Reveal>
        <div><span>CREATIVE GOAL</span><p>{project.goal}</p></div>
      </section>

      <section className="film-characters shell" aria-labelledby={`${project.slug}-characters`}>
        <div className="film-section-heading"><span className="eyebrow">04 · STORY WORLD</span><Reveal><h2 id={`${project.slug}-characters`}>Continuity begins<br />with <em>clear identities.</em></h2></Reveal></div>
        <div className="film-character-grid">{project.characters.map((character, index) => <article key={character.name}><span>0{index + 1}</span><h3>{character.name}</h3><p>{character.description}</p></article>)}</div>
      </section>

      <section className="film-frames shell" aria-labelledby={`${project.slug}-frames`}>
        <div className="film-section-heading"><span className="eyebrow">05 · SELECTED FRAMES</span><Reveal><h2 id={`${project.slug}-frames`}>The story,<br /><em>held in moments.</em></h2></Reveal></div>
        <div className="film-frame-grid">{project.frames.map((frame, index) => <figure key={frame.src} className={`film-frame frame-${index + 1}`}><div><Image src={frame.src} alt={frame.alt} fill sizes="(max-width: 720px) 100vw, 60vw" /></div><figcaption><span>{String(index + 1).padStart(2, "0")}</span>{frame.caption}</figcaption></figure>)}</div>
      </section>

      <section className="film-direction shell">
        <div><span className="eyebrow">06 · VISUAL DIRECTION</span>{project.visualDirection.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <div><span className="eyebrow">SOUND DIRECTION</span><p>{project.soundDirection}</p></div>
      </section>

      {isDance && <section className="film-dialogue shell"><span className="eyebrow">SELECTED DIALOGUE</span><div>{danceDialogue.map((line, index) => <blockquote key={line} className={`dialogue-${index + 1}`}>“{line}”</blockquote>)}</div></section>}

      <section className="film-workflow shell" aria-labelledby={`${project.slug}-workflow`}>
        <div className="film-section-heading"><span className="eyebrow">07 · PRODUCTION WORKFLOW</span><Reveal><h2 id={`${project.slug}-workflow`}>A controlled system<br />for <em>uncontrolled variables.</em></h2></Reveal></div>
        <ol>{project.workflow.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>)}</ol>
      </section>

      <section className="film-tools shell"><span className="eyebrow">08 · TOOLS</span><div>{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></section>

      {project.result && <section className="film-result shell"><div><span className="eyebrow">09 · CLIENT RESULT</span><Reveal><h2>Approved, delivered<br />and built to <em>move beyond the portfolio.</em></h2></Reveal><p>{project.result.intro}</p></div><ul>{project.result.points.map((point) => <li key={point}><span>✦</span>{point}</li>)}</ul></section>}

      <section className="film-testimonial shell">
        <Quote aria-hidden="true" />
        <blockquote>“{project.testimonial.quote}”</blockquote>
        <footer><strong>{project.testimonial.rating}</strong><span>{project.testimonial.client} · {project.testimonial.location}</span>{project.testimonial.note && <small>{project.testimonial.note}</small>}</footer>
      </section>

      <section className="film-cta shell">
        <span className="eyebrow">DIRECT A WORLD, NOT JUST A CLIP</span>
        <Reveal><h2>Have a story that needs<br /><em>cinematic weight?</em></h2></Reveal>
        <div><a className="pill pill-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Discuss an AI filmmaking project with Ultimate Moxie">Discuss a film project <ArrowUpRight /></a><Link className="text-link" href={relatedHref}>Next case study: {relatedTitle} <ArrowRight /></Link></div>
      </section>
    </>
  );
}
