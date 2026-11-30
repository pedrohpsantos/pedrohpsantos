import Image from "next/image";
import { preload } from "react-dom";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile, ui } from "../content/profile.mjs";
import { cases } from "../content/cases.mjs";
import { type Locale, urlFor } from "../lib/site";
import { withBase } from "../lib/base";
import { SiteFrame } from "./SiteFrame";
import { WorkPreview, PauseMotion } from "./WorkPreview";
import { Experiments } from "./Experiments";
import { EvidenceCover, coverOf } from "./EvidenceCover";

type Pillar = { title: string; body: string; cases: string[] };
type Note = { emoji: string; text: string };

// Content strings may mark inline code with <code>…</code>; render it as elements, never as raw HTML.
function withCode(text: string) {
  return text.split(/<code>(.*?)<\/code>/).map((part, index) => index % 2 ? <code key={index}>{part}</code> : part);
}
type Metric = { value: string; label: string };

function Globe() {
  // The grid rotates as its own <svg> box so the browser can composite the animation instead of repainting SVG content.
  return <span className="globe-disc" aria-hidden="true">
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.65"><circle cx="32" cy="32" r="24"/></svg>
    <svg className="globe-grid" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.65"><ellipse cx="32" cy="32" rx="12" ry="24"/>
      <path d="M8 32h48M12 19q20 9 40 0M12 45q20-9 40 0M32 8v48"/></svg></span>;
}
export function Home({lang}:{lang:Locale}) {
  // The portrait is the LCP element: start it from <head>, ahead of the framework scripts.
  preload(withBase("/portrait/pedro-photo-400.avif"), { as: "image", type: "image/avif", fetchPriority: "high" });
  const person = profile[lang];
  const words = ui[lang];
  const projects = cases.map((entry, index) => ({slug:entry.slug, ...entry[lang], coverData: coverOf(entry[lang], index)}));
  const total = projects.length;
  const titleOf = (slug: string) => projects.find(project => project.slug === slug)?.title ?? slug;
  const [main, others] = [projects.slice(0, 2), projects.slice(2)];
  const path = [person.experience[0], person.experience[1], person.experience[2], person.education[0]];
  return <SiteFrame lang={lang} page="home">
    <main id="conteudo">
      <section className="hero" aria-labelledby="hero-name">
        <h1 className="sr-only" id="hero-name">{person.name}</h1>
        <div className="hero-photo">
          {/* Native picture selects a locally encoded format and preserves the photographic cutout. */}
          <picture><source type="image/avif" srcSet={withBase("/portrait/pedro-photo-400.avif")}/>
            <Image src={withBase("/portrait/pedro-photo-400.webp")} alt="" width={400} height={400} loading="eager" fetchPriority="high" unoptimized/>
          </picture>
        </div>
        <div className="hero-location"><span>{words.based}<br/>{words.city}<small className="hero-coords">{words.coords}</small></span><Globe/></div>
        <div className="hero-role"><ArrowDownRight aria-hidden="true" strokeWidth={1.4}/>
          <p>{words.occupation[0]}<br/>{words.occupation[1]}</p></div>
        <div className="marquee" aria-hidden="true"><div className="marquee-track">
          {[0,1].map(copy => <div className="marquee-group" key={copy}>{[0,1].map(i => <span key={i}>{person.shortName} — </span>)}</div>)}
        </div></div>
        <PauseMotion pause={words.pause} play={words.play}/>
      </section>
      <section className="intro-section container" aria-label={words.aboutMe}>
        <div>
          <h2 className="word-reveal">{person.intro.split(" ").map((word,i) => <span key={i}>{word} </span>)}</h2>
          <div className="intro-actions">
            <a className="pill blue" href="#destaques">{words.explore}<ArrowDownRight size={18} aria-hidden="true"/></a>
            <a className="pill outline" href="#contato">{words.reach}</a>
          </div>
        </div>
        <div><p>{person.about}</p><a className="orb ink" data-magnetic href={urlFor(lang,"about")}>{words.aboutMe}</a></div>
      </section>
      <section className="featured container" id="destaques" aria-labelledby="featured-heading">
        <h2 id="featured-heading" className="section-label">{words.featured}</h2>
        <div className="featured-grid">
          {main.map(project => {
            const metric: Metric | undefined = project.metrics[0];
            const url = urlFor(lang, "case", project.slug);
            return <article className="feature-card" key={project.slug} data-reveal>
              <a className="feature-cover" href={url} tabIndex={-1} aria-hidden="true">
                <EvidenceCover cover={project.coverData} total={total}/>
              </a>
              <p className="feature-context">{project.context} · {project.year}</p>
              <h3><a href={url}>{project.title}</a></h3>
              <p className="feature-summary">{project.summary}</p>
              <p className="feature-role"><strong>{words.role}:</strong> {project.position}</p>
              {metric && <div className="feature-result">
                <b>{metric.value}</b><span>{metric.label}</span><small>{words.authorData} {project.evidence.scope}</small>
              </div>}
              <a className="feature-link" href={url}>{words.openCase}<ArrowUpRight size={18} aria-hidden="true"/></a>
            </article>;
          })}
        </div>
      </section>
      <section className="selected container" aria-labelledby="selected-heading">
        <h2 id="selected-heading" className="section-label">{words.others}</h2>
        <WorkPreview total={total} items={others.map(p=>({title:p.title,year:p.year,role:p.position,context:p.context,cover:p.coverData,url:urlFor(lang,"case",p.slug)}))} view={words.view}/>
        <div className="more-work"><a href={urlFor(lang,"work")} className="pill outline" data-magnetic>{words.more}<sup>{projects.length}</sup></a></div>
      </section>
      <section className="pillars container" aria-labelledby="pillars-heading">
        <h2 id="pillars-heading" className="section-label">{words.pillars}</h2>
        <ol>{(person.pillars as Pillar[]).map((pillar, index) => <li key={pillar.title} data-reveal>
          <span className="pillar-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h3>{pillar.title}</h3><p>{pillar.body}</p>
          <ul aria-label={words.work}>{pillar.cases.map(slug => <li key={slug}><a href={urlFor(lang,"case",slug)}>{titleOf(slug)}</a></li>)}</ul>
        </li>)}</ol>
      </section>
      <section className="path container" aria-labelledby="path-heading">
        <h2 id="path-heading" className="section-label">{words.path}</h2>
        <ol>{path.map(entry => <li key={entry.title} data-reveal>
          <span>{entry.period}</span><h3>{entry.title}</h3><p>{entry.org}</p>
        </li>)}</ol>
        <div className="more-work"><a href={urlFor(lang,"about")} className="pill outline" data-magnetic>{words.fullPath}</a></div>
      </section>
      <section className="experiments container" aria-labelledby="experiments-heading">
        <h2 className="section-label" id="experiments-heading">{words.experiments}</h2>
        <Experiments items={person.experiments} labels={{all: words.all, filter: words.filterExperiments}}/>
      </section>
      <section className="off-record container" aria-labelledby="off-record-heading">
        <h2 id="off-record-heading" className="section-label">{words.offRecord}</h2>
        <ol>{(person.offRecord as Note[]).map((note, index) => <li key={note.emoji}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")} {note.emoji}</span><p>{withCode(note.text)}</p>
        </li>)}</ol>
        <blockquote>“{person.quote}”</blockquote>
      </section>
      <div className="gallery" aria-hidden="true">
        {[projects.slice(0,3),projects.slice(3)].map((row,i) => <div key={i} className={`gallery-row row-${i}`}>
          {[...row,...row].map((p,n) => <div className="gallery-tile" key={n}><EvidenceCover cover={p.coverData} total={total}/></div>)}
        </div>)}
      </div>
      <div className="footer-curve" aria-hidden="true"><div/></div>
    </main>
  </SiteFrame>;
}
