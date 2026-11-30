import { cases } from "../content/cases.mjs";
import { profile } from "../content/profile.mjs";

// One-page résumé: the four teaching-assistant terms become one entry, education fits on one line per course
// and each project keeps its role and one sentence. Everything is derived from content/.
function teachingEntry(entries, labels) {
  const disciplines = entries.map(entry => `${entry.title.replace(/^Monitor em |^Teaching Assistant, /, "")} (${entry.period})`);
  const body = disciplines.length > 1
    ? `${disciplines.slice(0, -1).join(", ")} ${labels.and} ${disciplines.at(-1)}.`
    : `${disciplines[0]}.`;
  const start = entries.at(-1).period.split(" – ")[0];
  const finish = entries[0].period.split(" – ")[1];
  return { title: labels.teaching, org: entries[0].org, period: `${start} – ${finish}`, body };
}

export function resumeModel(locale) {
  const person = profile[locale];
  const labels = person.docLabels;
  const contacts = [
    { label: person.email, url: `mailto:${person.email}` },
    ...[person.website, person.github, person.linkedin].map(url => ({
      label: new URL(url).hostname.replace(/^www\./, "") + new URL(url).pathname.replace(/\/$/, ""),
      url,
    })),
  ];
  const isTeaching = entry => /^Monitor em |^Teaching Assistant, /.test(entry.title);
  const teaching = person.experience.filter(isTeaching);
  const experience = [];
  for (const entry of person.experience) {
    if (!isTeaching(entry)) experience.push(entry);
    else if (entry === teaching[0]) experience.push(teachingEntry(teaching, labels));
  }
  const projects = cases.map(project => {
    const item = project[locale];
    return { title: item.title, position: item.position, summary: item.card.tagline, highlight: item.card.highlight, url: item.repo };
  });
  const lists = [
    { title: labels.stack, values: person.stack },
    { title: labels.skills, values: person.skills },
    { title: labels.certifications, values: person.certifications },
    { title: labels.languages, values: person.languages },
  ];
  return { person, labels, contacts, experience, projects, lists };
}

// The export validates the complete printed text against these same source fields.
export function expectedResume(locale) {
  const { person, labels, contacts, experience, projects, lists } = resumeModel(locale);
  return {
    text: [
      person.name, person.headline, person.location, ...contacts.map(c => c.label),
      labels.profileLabel, person.intro, `${labels.objective}:`, person.objective, labels.experience,
      ...experience.flatMap(item => [item.title, item.period, item.org, item.body]),
      labels.education, ...person.education.flatMap(item => [item.title, `· ${item.org}`, item.period]),
      labels.projects, ...projects.flatMap(item => [item.title, `· ${item.position}`, item.summary, item.highlight]),
      ...lists.flatMap(list => [`${list.title}:`, list.values.join(" · ")]),
    ],
    urls: [...contacts.map(c => c.url), ...projects.map(p => p.url)],
  };
}
