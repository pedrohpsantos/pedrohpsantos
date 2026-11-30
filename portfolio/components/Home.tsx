import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile, ui } from "../content/profile.mjs";
import { cases } from "../content/cases.mjs";
import { type Locale, urlFor } from "../lib/site";
import { SiteFrame } from "./SiteFrame";
import { WorkPreview, PauseMotion } from "./WorkPreview";

function Globe() {
  return <span className="globe-disc" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.65">
    <circle cx="32" cy="32" r="24"/><g className="globe-grid"><ellipse cx="32" cy="32" rx="12" ry="24"/>
    <path d="M8 32h48M12 19q20 9 40 0M12 45q20-9 40 0M32 8v48"/></g></svg></span>;
}
export function Home({lang}:{lang:Locale}) {
  const person = profile[lang];
  const words = ui[lang];
  const projects = cases.map(entry => ({slug:entry.slug, ...entry[lang]}));
  return <SiteFrame lang={lang} page="home">
    <main id="conteudo">
      <section className="hero" aria-labelledby="hero-name">
        <h1 className="sr-only" id="hero-name">{person.name}</h1>
        <div className="hero-photo">
          {/* Native picture selects a locally encoded format and preserves the photographic cutout. */}
          <picture><source type="image/avif" srcSet="/portrait/pedro-400.avif"/>
            <Image src="/portrait/pedro-400.webp" alt="" width={400} height={368} loading="eager" fetchPriority="high" unoptimized/>
          </picture>
        </div>
        <div className="hero-location"><span>{words.based}<br/>{words.city}</span><Globe/></div>
        <div className="hero-role"><ArrowDownRight aria-hidden="true" strokeWidth={1.4}/>
          <p>{words.occupation[0]}<br/>{words.occupation[1]}</p></div>
        <div className="marquee" aria-hidden="true"><div className="marquee-track">
          {[0,1].map(copy => <div className="marquee-group" key={copy}>{[0,1].map(i => <span key={i}>{person.shortName} — </span>)}</div>)}
        </div></div>
        <PauseMotion pause={words.pause} play={words.play}/>
      </section>
      <section className="intro-section container" aria-label={words.aboutMe}>
        <h2 className="word-reveal">{person.intro.split(" ").map((word,i) => <span key={i}>{word} </span>)}</h2>
        <div><p>{person.about}</p><a className="orb ink" data-magnetic href={urlFor(lang,"about")}>{words.aboutMe}</a></div>
      </section>
      <section className="selected container" aria-labelledby="selected-heading">
        <h2 id="selected-heading" className="section-label">{words.selected}</h2>
        <WorkPreview items={projects.slice(0,4).map(p=>({title:p.title,year:p.year,role:p.position,context:p.context,cover:p.cover,url:urlFor(lang,"case",p.slug)}))} view={words.view}/>
        <div className="more-work"><a href={urlFor(lang,"work")} className="pill outline" data-magnetic>{words.more}<sup>{projects.length}</sup></a></div>
      </section>
      <section className="experiments container" aria-labelledby="experiments-heading">
        <h2 className="section-label" id="experiments-heading">{words.experiments}</h2>
        <div>{person.experiments.map(item => <a href={item.url} rel="noopener noreferrer" key={item.url}>
          <h3>{item.title}<ArrowUpRight size={20} aria-hidden="true"/></h3><p>{item.summary}</p></a>)}</div>
      </section>
      <div className="gallery" aria-hidden="true">
        {[projects.slice(0,3),projects.slice(3)].map((row,i) => <div key={i} className={`gallery-row row-${i}`}>
          {[...row,...row].map((p,n) => <div className="gallery-tile" key={n}><Image src={p.cover} alt="" width={600} height={375} unoptimized loading="lazy"/></div>)}
        </div>)}
      </div>
      <div className="footer-curve" aria-hidden="true"><div/></div>
    </main>
  </SiteFrame>;
}
