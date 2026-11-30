import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { cases } from "../content/cases.mjs";
import { profile, ui } from "../content/profile.mjs";
import { type Locale, pageMeta, pdfFor, urlFor } from "../lib/site";
import { withBase } from "../lib/base";
import { SiteFrame } from "./SiteFrame";
import { ArchitectureDiagram, ReadingProgress } from "./CaseExtras";
import { Experiments } from "./Experiments";
import { EvidenceCover, coverOf } from "./EvidenceCover";
import "../app/inner.css";

type IntroEntry = { title: string; org: string; period: string; body: string };
type TextSection = { title: string; body: string };
type ProjectMetric = { value: string; label: string };
type LanguageProps = { lang: Locale };
export type ProjectRoute = { params: Promise<{ slug: string }> };

function Portrait({ className }: { className: string }) {
  return <picture className={className}>
    <source srcSet={withBase("/portrait/pedro-photo-400.avif")} type="image/avif" />
    <Image src={withBase("/portrait/pedro-photo-400.webp")} width={400} height={400} unoptimized loading="eager" alt="Pedro Henrique" />
  </picture>;
}

function Timeline({ title, entries }: { title: string; entries: IntroEntry[] }) {
  return <section className="inner-group inner-timeline">
    <h2>{title}</h2>
    <ol>{entries.map(entry => <li key={entry.title}>
      <p className="inner-caption">{entry.period}</p>
      <h3>{entry.title}</h3><p className="inner-org">{entry.org}</p><p>{entry.body}</p>
    </li>)}</ol>
  </section>;
}

export function WorkPage({ lang }: LanguageProps) {
  const words = ui[lang];
  const person = profile[lang];
  const filters = ["all", "ai", "backend", "systems"] as const;

  return <SiteFrame lang={lang} page="work"><main id="conteudo" className="inner-page inner-work container">
    <header className="inner-opening"><h1>{words.archive}</h1></header>
    <div className="inner-archive">
      <fieldset className="inner-filters" aria-label={words.filter}>
        <legend className="inner-visually-hidden">{words.filter}</legend>
        {filters.map((key, index) => {
          const total = key === "all" ? cases.length : cases.filter(item => item[lang].filters.includes(key)).length;
          return <label key={key}>
            <input type="radio" name="work-filter" value={key} defaultChecked={index === 0} />
            <span>{words.filters[index]}<sup aria-hidden="true">{total}</sup></span>
          </label>;
        })}
      </fieldset>
      <table className="inner-work-table" role="table">
        <caption className="inner-visually-hidden">{words.archive}</caption>
        <thead><tr><th scope="col">{words.project}</th><th scope="col">{words.context}</th><th scope="col">{words.role}</th><th scope="col">{words.year}</th></tr></thead>
        <tbody>
          {cases.map(({ slug, ...translation }, index) => {
            const project = translation[lang];
            return <tr key={slug} data-work-filters={project.filters.join(" ")}>
              <th scope="row"><a href={urlFor(lang, "case", slug)}>
                <span className="inner-work-cover"><EvidenceCover cover={coverOf(project, index)} total={cases.length}/></span>
                <span>{project.title}</span>
              </a></th>
              <td><span className="inner-mobile-field">{words.context}</span>{project.context}</td>
              <td><span className="inner-mobile-field">{words.role}</span>{project.position}</td>
              <td><span className="inner-mobile-field">{words.year}</span>{project.year}</td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>
    <section className="inner-lab inner-group">
      <div><h2>{words.experiments}</h2><p>{person.experimentsIntro}</p></div>
      <Experiments items={person.experiments} labels={{ all: words.all, filter: words.filterExperiments }}/>
    </section>
  </main></SiteFrame>;
}

export function AboutPage({ lang }: LanguageProps) {
  const words = ui[lang];
  const person = profile[lang];
  const lists = [
    { title: words.certificates, items: person.certifications },
    { title: words.spoken, items: person.languages },
    { title: person.docLabels.skills, items: person.skills },
    { title: person.docLabels.stack, items: person.stack },
  ];
  return <SiteFrame lang={lang} page="about"><main id="conteudo" className="inner-page inner-about container">
    <header className="inner-about-hero inner-opening">
      <div><h1>{words.aboutMe}</h1><p className="inner-deck">{person.intro}</p></div>
      <Portrait className="inner-portrait" />
    </header>
    <section className="inner-profile inner-group">
      <div><h2>{person.name}</h2><p className="inner-caption">{person.location}</p></div>
      <div><p>{person.bio}</p><p>{person.objective}</p>
        <div className="inner-links">
          <a className="pill outline" href={urlFor(lang, "resume")}>{words.readResume}<ArrowUpRight size={17} aria-hidden="true"/></a>
          <a href={pdfFor("pt")} className="inner-line-link" download>{person.docLabels.pdfPt}<ArrowDown size={15} aria-hidden="true"/></a>
          <a href={pdfFor("en")} className="inner-line-link" download>{person.docLabels.pdfEn}<ArrowDown size={15} aria-hidden="true"/></a>
        </div>
      </div>
    </section>
    <section className="inner-help"><h2>{words.help}</h2>
      <ol>{person.help.map((item, index) => <li key={item.title}>
        <span className="inner-caption" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <h3>{item.title}</h3><p>{item.body}</p>
      </li>)}</ol>
    </section>
    <Timeline title={words.experience} entries={person.experience} />
    <Timeline title={words.education} entries={person.education} />
    <div className="inner-about-lists">
      {lists.map(({ title, items }) => <section key={title}><h2>{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>)}
    </div>
  </main></SiteFrame>;
}

export function ContactPage({ lang }: LanguageProps) {
  const person = profile[lang];
  const words = ui[lang];
  return <SiteFrame lang={lang} page="contact"><main id="conteudo" className="inner-page inner-contact">
    <div className="container">
      <div className="inner-contact-opening"><Portrait className="inner-contact-avatar"/>
        <h1>{words.together.map((line, index) => <span key={line} className={index ? "serif" : undefined}>{line}</span>)}</h1>
      </div>
      <div className="inner-contact-body"><p>{person.objective}</p>
        <div className="inner-contact-action"><a className="orb blue" href={`mailto:${person.email}`} data-magnetic>{words.talk}</a></div>
      </div>
    </div>
  </main></SiteFrame>;
}

export function projectParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function projectMetadata(lang: Locale, params: ProjectRoute["params"]) {
  const { slug } = await params;
  const item = cases.find(project => project.slug === slug);
  if (!item) notFound();
  return pageMeta(lang, "case", item[lang].title, item[lang].summary, slug);
}

export async function ProjectPage({ lang, params }: LanguageProps & ProjectRoute) {
  const { slug } = await params;
  const position = cases.findIndex(item => item.slug === slug);
  if (position < 0) notFound();
  const project = cases[position][lang];
  const flow: TextSection[] = project.flow;
  const sections: TextSection[] = project.sections;
  const metrics: ProjectMetric[] = project.metrics;
  const next = cases[(position + 1) % cases.length];
  const words = ui[lang];
  const demo = cases[position].demo;
  const email = profile[lang].email;
  const contribution = (project.sources as { label: string; url: string }[]).find(source => source.url.includes("/pull/"));
  const subject = encodeURIComponent(`${words.demoSubject}: ${project.title}`);
  const primary = {
    request: { label: words.requestDemo, href: `mailto:${email}?subject=${subject}` },
    local: { label: words.localRun, href: project.repo },
    live: { label: words.openLive, href: demo.url ?? project.repo },
    closed: { label: words.seeArchitecture, href: "#arquitetura" },
    code: { label: words.seeArchitecture, href: "#arquitetura" },
  }[demo.kind as "request" | "local" | "live" | "closed" | "code"];
  const actions = [
    { ...primary, main: true },
    ...(demo.kind === "local" ? [] : [{ label: words.seeCode, href: project.repo, main: false }]),
    ...(contribution ? [{ label: words.seeContribution, href: contribution.url, main: false }] : []),
  ];

  return <SiteFrame lang={lang} page="case" slug={slug} title={project.title}>
    <main id="conteudo" className="inner-page inner-case">
      <ReadingProgress label={words.progress}/>
      <article>
        <header className="inner-case-opening container">
          <a className="inner-back" href={urlFor(lang,"work")}><ArrowLeft size={17} aria-hidden="true"/>{words.work}</a>
          <h1>{project.title}</h1>
          <dl className="inner-meta">
            {[[words.role,project.position],[words.team,project.team],[words.stack,project.stack.join(" · ")],[words.year,project.year]].filter(([,value]) => value).map(([label,value]) =>
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </header>
        <div className={`inner-case-cover inner-cover-${slug}`}>
          <EvidenceCover cover={coverOf(project, position)} total={cases.length}/>
        </div>
        <div className="container inner-case-text">
          <section className="inner-group inner-case-intro">
            <h2>{words.context}</h2>
            <div><p className="inner-deck">{project.summary}</p><h3>{words.contribution}</h3><p>{project.role}</p>
              <h3>{words.availability}</h3><p>{project.status}</p>
              <div className="inner-case-actions">{actions.map(action => {
                const external = action.href.startsWith("http");
                return <a key={action.label} href={action.href} className={action.main ? "pill blue" : "pill outline"}
                  rel={external ? "noopener noreferrer" : undefined}>{action.label}<ArrowUpRight size={17} aria-hidden="true"/></a>;
              })}</div></div>
          </section>
          <ArchitectureDiagram project={project.title} steps={flow}
            labels={{ heading: words.architecture, diagram: words.diagram, hint: words.diagramHint, simplified: words.simplified }}/>
          <div className="inner-discussion">{sections.map(section => <section className="inner-group" key={section.title}>
            <h2>{section.title}</h2><p>{section.body}</p>
          </section>)}</div>
          {metrics.length > 0 && <section className="inner-outcomes">
            <h2>{words.results}</h2><p>{project.evidence.scope}</p>
            <dl>{metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
            <p className="inner-source-note">{words.sourceNote} {project.evidence.resultsOrigin}</p>
          </section>}
          <section className="inner-group inner-references"><h2>{words.sources}</h2>
            <ul>{[{ label: words.code, url: project.repo }, ...project.sources].map(source => <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer">{source.label}<ArrowUpRight size={20} aria-hidden="true"/></a>
            </li>)}</ul>
          </section>
        </div>
      </article>
      <nav className="inner-next" aria-label={words.next}>
        <a className="container" href={urlFor(lang, "case", next.slug)}>
          <div><span className="inner-caption">{words.next}</span><strong>{next[lang].title}</strong></div>
          <span className="inner-next-cover"><EvidenceCover cover={coverOf(next[lang], (position + 1) % cases.length)} total={cases.length}/></span>
        </a>
      </nav>
    </main>
  </SiteFrame>;
}
