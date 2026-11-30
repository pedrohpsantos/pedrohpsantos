import { resumeModel } from "./resume-model.mjs";
import { pdfFor, type Locale } from "../lib/site";
import { SiteFrame } from "./SiteFrame";
import "./resume.css";

type Entry = { title: string; org: string; period: string; body: string };

function Entries({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      {entries.map(entry => (
        <div className="cv-entry" key={`${entry.org}-${entry.title}`}>
          <div className="cv-entry-head"><h3>{entry.title}</h3><span>{entry.period}</span></div>
          <p className="cv-organization">{entry.org}</p>
          <p>{entry.body}</p>
        </div>
      ))}
    </section>
  );
}

export function Resume({ locale }: { locale: Locale }) {
  const { person, labels, contacts, projects, lists } = resumeModel(locale);
  const pdf = pdfFor(locale);
  return (
    <SiteFrame lang={locale} page="resume"><main className="resume-page" id="conteudo">
      <div className="cv-toolbar"><a href={pdf} download>{labels.download}</a></div>
      <article className="cv-document" aria-label={labels.resume}>
        <div className="cv-sheet">
          <header className="cv-heading">
            <p className="cv-type">{labels.resume}</p>
            <h1>{person.name}</h1>
            <p className="cv-headline">{person.headline}</p>
            <div className="cv-contacts">
              <span>{person.location}</span>
              {contacts.map(contact => <a key={contact.url} href={contact.url} rel="noopener noreferrer">{contact.label}</a>)}
            </div>
          </header>
          <p className="cv-bio">{person.bio}</p>
          <section className="cv-objective"><h2>{labels.objective}</h2><p>{person.objective}</p></section>
          <Entries title={labels.experience} entries={person.experience} />
        </div>
        <div className="cv-sheet">
          <Entries title={labels.education} entries={person.education} />
          <section className="cv-section">
            <h2>{labels.projects}</h2>
            <div className="cv-projects">
              {projects.map(project => (
                <div className="cv-project" key={project.url}>
                  <h3><a href={project.url} rel="noopener noreferrer">{project.title}</a></h3>
                  <p className="cv-organization">{project.position}</p><p>{project.summary}</p>
                </div>
              ))}
            </div>
          </section>
          <div className="cv-lists">
            {lists.map(list => <section className="cv-section" key={list.title}><h2>{list.title}</h2><ul>{list.values.map((v: string) => <li key={v}>{v}</li>)}</ul></section>)}
          </div>
        </div>
      </article>
    </main></SiteFrame>
  );
}
