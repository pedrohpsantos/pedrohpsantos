import { cases } from "../content/cases.mjs";
import { profile } from "../content/profile.mjs";

export function resumeModel(locale) {
  const person = profile[locale];
  const labels = person.docLabels;
  const contacts = [
    { label: person.email, url: `mailto:${person.email}` },
    ...[person.github, person.linkedin].map(url => ({
      label: new URL(url).hostname.replace(/^www\./, "") + new URL(url).pathname.replace(/\/$/, ""),
      url,
    })),
  ];
  const projects = cases.map(project => {
    const item = project[locale];
    return { title: item.title, position: item.position, summary: item.summary, url: item.repo };
  });
  const lists = [
    { title: labels.skills, values: person.skills },
    { title: labels.stack, values: person.stack },
    { title: labels.certifications, values: person.certifications },
    { title: labels.languages, values: person.languages },
  ];
  return { person, labels, contacts, projects, lists };
}

// The export validates the complete printed text against these same source fields.
export function expectedResume(locale) {
  const { person, labels, contacts, projects, lists } = resumeModel(locale);
  return {
    text: [
      labels.resume, person.name, person.headline, person.location, ...contacts.map(c => c.label),
      person.bio, labels.objective, person.objective, labels.experience,
      ...person.experience.flatMap(item => [item.title, item.period, item.org, item.body]),
      labels.education, ...person.education.flatMap(item => [item.title, item.period, item.org, item.body]),
      labels.projects, ...projects.flatMap(item => [item.title, item.position, item.summary]),
      ...lists.flatMap(list => [list.title, ...list.values]),
    ],
    urls: [...contacts.map(c => c.url), ...projects.map(p => p.url)],
  };
}
