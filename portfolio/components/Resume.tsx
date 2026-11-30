import type { ReactNode } from "react";
import { resumeModel } from "./resume-model.mjs";
import { pdfFor, type Locale } from "../lib/site";
import { SiteFrame } from "./SiteFrame";
import "./resume.css";

type Link = { label: string; url: string };
type Row = { label: string; value: string; extra?: { label: string; value: string } };
type Group = { title: string; link: Link; bullets: string[] };
type Job = { role: string; period: string; org: string; place: string; groups?: Group[]; bullets?: string[] };
type Project = { name: string; stack: string; period: string; link: Link; bullets: string[] };
type School = { school: string; place: string; degree: string; period: string };

// **text** in the content marks bold keywords.
function rich(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/).map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part);
}
function Bullets({ items }: { items: string[] }) {
  return <ul className="cv-bullets">{items.map(item => <li key={item}><span className="cv-dot" aria-hidden="true">•</span><span>{rich(item)}</span></li>)}</ul>;
}
function Out({ link }: { link: Link }) {
  return <a href={link.url} rel="noopener noreferrer">{link.label}</a>;
}
function Table({ rows }: { rows: Row[] }) {
  return <table className="cv-table"><tbody>{rows.map(row => <tr key={row.label}>
    <th scope="row">{row.label}:</th>
    <td>{row.value}{row.extra && <> <strong>{row.extra.label}:</strong> {row.extra.value}</>}</td>
  </tr>)}</tbody></table>;
}

export function Resume({ locale }: { locale: Locale }) {
  const { cv, labels } = resumeModel(locale);
  const pdf = pdfFor(locale);
  return (
    <SiteFrame lang={locale} page="resume"><main className="resume-page" id="conteudo">
      <div className="cv-toolbar"><a href={pdf} download={pdf.slice(1)}>{labels.download}</a></div>
      <article className="cv-document" aria-label={labels.resume}>
        <header className="cv-heading">
          <h1>{cv.name}</h1>
          <p className="cv-contacts">{cv.location}{(cv.contacts as Link[]).map(contact => <span key={contact.url}> | <Out link={contact}/></span>)}</p>
          <p className="cv-tagline"><em>{cv.tagline}</em></p>
        </header>

        <section><h2>{cv.headings.education}</h2>
          {(cv.education as School[]).map(item => <div className="cv-entry" key={item.school}>
            <div className="cv-row"><strong>{item.school}</strong><span>{item.place}</span></div>
            <div className="cv-row cv-sub"><em>{item.degree}</em><em>{item.period}</em></div>
          </div>)}
        </section>

        <section><h2>{cv.headings.experience}</h2>
          {(cv.experience as Job[]).map(job => <div className="cv-entry" key={job.role}>
            <div className="cv-row"><strong>{job.role}</strong><span>{job.period}</span></div>
            <div className="cv-row cv-sub"><em>{job.org}</em><em>{job.place}</em></div>
            {job.groups?.map(group => <div className="cv-group" key={group.title}>
              <div className="cv-row"><strong>{group.title}</strong><span className="cv-link"><Out link={group.link}/></span></div>
              <Bullets items={group.bullets}/>
            </div>)}
            {job.bullets && <Bullets items={job.bullets}/>}
          </div>)}
        </section>

        <section><h2>{cv.headings.projects}</h2>
          {(cv.projects as Project[]).map(project => <div className="cv-entry" key={project.name}>
            <div className="cv-row"><span><strong>{project.name}</strong> | <em>{project.stack}</em></span><span>{project.period}</span></div>
            <div className="cv-link"><Out link={project.link}/></div>
            <Bullets items={project.bullets}/>
          </div>)}
        </section>

        <section><h2>{cv.headings.skills}</h2><Table rows={cv.skills as Row[]}/></section>
        <section><h2>{cv.headings.extras}</h2><Table rows={cv.extras as Row[]}/></section>
      </article>
    </main></SiteFrame>
  );
}
