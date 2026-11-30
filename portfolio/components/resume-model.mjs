import { resume } from "../content/resume.mjs";
import { profile } from "../content/profile.mjs";

export const plain = text => text.replaceAll("**", "");

export function resumeModel(locale) {
  return { cv: resume[locale], labels: profile[locale].docLabels };
}

// The export validates the complete printed text against these same fields, separators and bullets included.
export function expectedResume(locale) {
  const { cv } = resumeModel(locale);
  const bullets = list => list.flatMap(item => ["•", plain(item)]);
  const rows = list => list.flatMap(row => [`${row.label}:`, row.value, ...(row.extra ? [`${row.extra.label}:`, row.extra.value] : [])]);
  return {
    name: cv.name,
    text: [
      cv.name, cv.location, ...cv.contacts.flatMap(contact => ["|", contact.label]), cv.tagline,
      cv.headings.education, ...cv.education.flatMap(item => [item.school, item.place, item.degree, item.period]),
      cv.headings.experience, ...cv.experience.flatMap(item => [
        item.role, item.period, item.org, item.place,
        ...(item.groups ?? []).flatMap(group => [group.title, group.link.label, ...bullets(group.bullets)]),
        ...bullets(item.bullets ?? []),
      ]),
      cv.headings.projects, ...cv.projects.flatMap(item => [item.name, "|", item.stack, item.period, item.link.label, ...bullets(item.bullets)]),
      cv.headings.skills, ...rows(cv.skills),
      cv.headings.extras, ...rows(cv.extras),
    ],
    urls: [
      ...cv.contacts.map(contact => contact.url),
      ...cv.experience.flatMap(item => (item.groups ?? []).map(group => group.link.url)),
      ...cv.projects.map(item => item.link.url),
    ],
  };
}
