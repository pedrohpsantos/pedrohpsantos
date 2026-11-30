import { resumeModel } from "./resume-model.mjs";
import { pdfFor, type Locale } from "../lib/site";
import { SiteFrame } from "./SiteFrame";
import "./resume.css";

type Entry = { title: string; org: string; period: string; body: string };
type ListEntry = { title: string; values: string[] };

export function Resume({ locale }: { locale: Locale }) {
  const { person, labels, contacts, experience, projects, lists } = resumeModel(locale);
  const pdf = pdfFor(locale);
  return (
    <SiteFrame lang={locale} page="resume"><main className="resume-page" id="conteudo">
      <div className="cv-toolbar"><a href={pdf} download>{labels.download}</a></div>
      <article className="cv-document" aria-label={labels.resume}>
        <div className="cv-sheet">
          <header className="cv-heading">
            <h1>{person.name}</h1>
            <p className="cv-headline">{person.headline}</p>
            <div className="cv-contacts">
              <span>{person.location}</span>
              {contacts.map(contact => <a key={contact.url} href={contact.url} rel="noopener noreferrer">{contact.label}</a>)}
            </div>
          </header>
          <section className="cv-section">
            <h2>{labels.profileLabel}</h2>
            <p>{person.intro}</p>
            <p className="cv-objective"><strong>{labels.objective}:</strong> {person.objective}</p>
          </section>
          <section className="cv-section">
            <h2>{labels.experience}</h2>
            {(experience as Entry[]).map(entry => (
              <div className="cv-entry" key={`${entry.org}-${entry.title}`}>
                <div className="cv-entry-head"><h3>{entry.title}</h3><span>{entry.period}</span></div>
                <p className="cv-organization">{entry.org}</p>
                <p>{entry.body}</p>
              </div>
            ))}
          </section>
          <section className="cv-section">
            <h2>{labels.education}</h2>
            <ul className="cv-education">
              {(person.education as Entry[]).map(entry => (
                <li key={entry.title}><span><strong>{entry.title}</strong> · {entry.org}</span><span>{entry.period}</span></li>
              ))}
            </ul>
          </section>
          <section className="cv-section">
            <h2>{labels.projects}</h2>
            <div className="cv-projects">
              {projects.map(project => (
                <div className="cv-project" key={project.url}>
                  <h3><a href={project.url} rel="noopener noreferrer">{project.title}</a> <span>· {project.position}</span></h3>
                  <p>{project.summary}</p>
                  <p className="cv-highlight">{project.highlight}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="cv-section cv-lists">
            {(lists as ListEntry[]).map(list => <p key={list.title}><strong>{list.title}:</strong> {list.values.join(" · ")}</p>)}
          </section>
        </div>
      </article>
    </main></SiteFrame>
  );
}
