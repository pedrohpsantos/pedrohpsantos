import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { cases } from "../content/cases.mjs";
import { profile } from "../content/profile.mjs";
import { expectedResume } from "../components/resume-model.mjs";

const readme = new URL("../../README.md", import.meta.url);
const start = "<!-- gen:start -->";
const end = "<!-- gen:end -->";

// Visual layer of the GitHub profile. Every service below answered with real data when this was written;
// text and facts come from content/, so the README cannot drift from the portfolio and the résumés.
const user = "pedrohpsantos";
const accent = "5A72F0";
const site = profile.en.website;
const casePath = { pt: "projetos", en: "en/projects" };
const pdf = { pt: `${site}curriculo-pedro-santos.pdf`, en: `${site}resume-pedro-santos.pdf` };
const typing = [
  "Applied AI & LLMs · RAG · Agents · OCR",
  "Tech Lead of Fatura Aberta @ AI Residency (UnB/Eldorado)",
  "Backend & AppSec · Python · FastAPI · TypeScript",
];
// Icons limited to technologies named in the LinkedIn stack or used in the listed projects and in this portfolio.
const icons = [
  ["Languages", "py,ts,java,c,bash"],
  ["Backend & Web", "fastapi,spring,react,nextjs,tailwind"],
  ["Data", "postgres,redis"],
  ["Infra & Tools", "docker,githubactions,terraform,gcp,cloudflare,linux,git,raspberrypi"],
];
const aiBadges = [["LLMs", "openai"], ["RAG", "databricks"], ["Agents · Google ADK", "google"], ["Ollama", "ollama"], ["OCR · Tesseract", "googledocs"], ["Embeddings", "huggingface"]];
const offRecord = [
  "🪟 Windows 11 on the outside, the Resistance lives in <code>WSL-Alpine</code>.",
  "☕ Fuel: coffee and rock.",
  "🏴‍☠️ CTF player in training. *\"Do or do not, there is no try\"*: atomic commits, precise logic.",
];

const q = value => encodeURIComponent(value);
const cell = value => value.replaceAll("|", "\\|").replaceAll("\n", " ");
const icon = name => `<img src="https://api.iconify.design/lucide/${name}.svg?color=%23${accent}" height="22" align="top" />`;
const badge = (label, message, color, logo, logoColor = "white") =>
  `https://img.shields.io/badge/${q(label).replaceAll("-", "--")}-${q(message).replaceAll("-", "--")}-${color}?style=for-the-badge&logo=${logo}&logoColor=${logoColor}`;
const caseUrl = (locale, slug) => `${site}${casePath[locale]}/${slug}/`;

function header() {
  const capsule = `https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,55:1c1d20,100:455ce9&height=210&section=header`
    + `&text=${q("Pedro Henrique Santos")}&fontSize=48&fontColor=ffffff&fontAlignY=36&animation=fadeIn`
    + `&desc=${q("Software Engineering @ UnB · Applied AI & Backend")}&descSize=18&descAlignY=58&descAlign=50`;
  const typed = `https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=21&duration=2800&pause=1200`
    + `&color=${accent}&background=00000000&center=true&vCenter=true&width=720&lines=${typing.map(q).join(";")}`;
  const p = profile.en;
  return [
    `<div align="center">`,
    `  <img src="${capsule}" alt="Pedro Henrique Santos" width="100%" />`,
    ``,
    `  <a href="${site}"><img src="${typed}" alt="${typing.join(" · ")}" /></a>`,
    ``,
    `  <p>`,
    `    <a href="${site}"><img src="${badge("Portfolio", "pedrohpsantos.github.io", "455CE9", "githubpages")}" alt="Portfolio" /></a>`,
    `    <a href="${p.linkedin}"><img src="${badge("LinkedIn", "pedrohpsant0s", "0A66C2", "linkedin")}" alt="LinkedIn" /></a>`,
    `    <a href="mailto:${p.email}"><img src="${badge("Email", "contato.pedrohpsantos", "1C1D20", "gmail", accent)}" alt="Email" /></a>`,
    `    <a href="${pdf.en}"><img src="${badge("Résumé", "PDF · EN", "1C1D20", "readdotcv", accent)}" alt="Résumé (English)" /></a>`,
    `    <a href="${pdf.pt}"><img src="${badge("Currículo", "PDF · PT", "1C1D20", "readdotcv", accent)}" alt="Currículo (português)" /></a>`,
    `  </p>`,
    `  <p>`,
    `    <img src="https://img.shields.io/badge/${q("Based in")}-${q("Brasília, Brazil")}-0d1117?style=flat&logo=googlemaps&logoColor=${accent}" alt="Based in Brasília, Brazil" />`,
    `    <img src="https://img.shields.io/badge/${q("Open to")}-${q("Internships · BR hybrid/remote · abroad")}-2ea043?style=flat" alt="Open to internships" />`,
    `    <img src="https://komarev.com/ghpvc/?username=${user}&style=flat&color=${accent}&label=${q("Profile views")}" alt="Profile views" />`,
    `  </p>`,
    `</div>`,
  ].join("\n");
}

function about() {
  const p = profile.en;
  const now = p.experience.slice(0, 2).map(item => `- 🛰️ **Now:** ${item.title} · ${item.org} (${item.period}).`);
  return [
    `### ${icon("user-round")} About me`, "",
    p.bio, "",
    ...now,
    `- 🧪 **Focus:** ${p.pillars.map(pillar => pillar.title).join(" · ")}.`,
    `- 🛡️ **Second track:** Information Security at UniFatecie. Authentication, CSP, secret scanning and audit trails are design requirements, not afterthoughts.`,
    `- 🎯 **Looking for:** ${p.objective.replace(/^I am seeking an? /, "").replace(/\.$/, "")}.`,
  ].join("\n");
}

function featured() {
  const rows = cases.map(({ slug, en }) => {
    const metric = en.metrics[0];
    const highlight = metric ? `<br>📊 **${cell(metric.value)}** · ${cell(metric.label)}` : "";
    return `| **[${cell(en.title)}](${caseUrl("en", slug)})**<br><sub>[code](${en.repo})</sub> | ${cell(en.summary)}${highlight} | ${cell(en.stack.join(" · "))} | ${cell(en.position)} |`;
  });
  return [
    `### ${icon("rocket")} Featured work`, "",
    "| Project | What it does | Stack | My role |", "|---|---|---|---|", ...rows, "",
    `<sub>Figures reported by the author; scope and conditions are described in each [case study](${site}en/work/).</sub>`,
  ].join("\n");
}

function stack() {
  const rows = icons.map(([label, ids]) => `  <tr>\n    <td><b>${label}</b></td>\n    <td><img src="https://skillicons.dev/icons?i=${ids}&theme=dark" alt="${ids.replaceAll(",", ", ")}" /></td>\n  </tr>`);
  const ai = aiBadges.map(([label, logo]) => `<img src="https://img.shields.io/badge/${q(label)}-0d1117?style=flat&logo=${logo}&logoColor=${accent}" alt="${label}" />`).join("\n      ");
  return [
    `### ${icon("swords")} Tech stack`, "",
    "<table>", ...rows, `  <tr>\n    <td><b>AI</b></td>\n    <td>\n      ${ai}\n    </td>\n  </tr>`, "</table>",
  ].join("\n");
}

function stats() {
  const colors = `bg_color=0d1117&title_color=${accent}&icon_color=${accent}&text_color=c9d1d9&border_color=30363d`;
  const streak = `background=0d1117&ring=${accent}&fire=${accent}&currStreakLabel=${accent}&sideLabels=c9d1d9&dates=8b949e&currStreakNum=ffffff&sideNums=ffffff&stroke=30363d&border=30363d`;
  const snake = `https://raw.githubusercontent.com/${user}/${user}/output/github-snake`;
  return [
    `### ${icon("database-zap")} GitHub stats`, "",
    `<div align="center">`,
    `  <img src="https://github-readme-stats.vercel.app/api?username=${user}&show_icons=true&include_all_commits=true&count_private=true&${colors}" height="170" alt="GitHub stats" />`,
    `  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${user}&layout=compact&langs_count=8&${colors}" height="170" alt="Most used languages" />`,
    `  <br>`,
    `  <img src="https://streak-stats.demolab.com?user=${user}&${streak}" alt="Contribution streak" />`,
    `  <br><br>`,
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="${snake}-dark.svg" />`,
    `    <source media="(prefers-color-scheme: light)" srcset="${snake}.svg" />`,
    `    <img alt="Contribution snake" src="${snake}.svg" />`,
    `  </picture>`,
    `</div>`,
  ].join("\n");
}

function credentials() {
  const p = profile.en;
  return [
    `### ${icon("award")} Certifications & languages`, "",
    ...p.certifications.map(item => `- 🏅 ${item}`),
    `- 🌎 ${p.languages.join(" · ")}`,
  ].join("\n");
}

function portuguese() {
  const p = profile.pt;
  const l = p.docLabels;
  const rows = cases.map(({ slug, pt }) => {
    const metric = pt.metrics[0];
    return `| [${cell(pt.title)}](${caseUrl("pt", slug)}) | ${cell(pt.position)} | ${metric ? `**${cell(metric.value)}** · ${cell(metric.label)}` : cell(pt.status)} |`;
  });
  return [
    "<details>", "<summary>🇧🇷 Versão em português</summary>", "",
    `**${p.headline}**`, "", p.bio, "", p.objective, "",
    `[Portfólio](${site}) · [${l.pdfPt}](${pdf.pt}) · [${l.pdfEn}](${pdf.en}) · [LinkedIn](${p.linkedin}) · [${p.email}](mailto:${p.email})`, "",
    `#### ${l.now}`, "", ...p.experience.slice(0, 2).map(item => `- **${item.title}** · ${item.org} (${item.period}). ${item.body}`), "",
    `#### ${l.projects}`, "", `| ${l.project} | ${l.role} | ${l.result} |`, "| --- | --- | --- |", ...rows, "",
    `<sub>Dados informados pelo autor; escopo e condições em cada estudo de caso.</sub>`, "",
    "</details>",
  ].join("\n");
}

function footer() {
  return [
    `### ${icon("dices")} Off the record`, "", ...offRecord.map(item => `- ${item}`), "",
    `<div align="center">`,
    `  <h3><i>"May the Source be with you."</i></h3>`,
    `  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:455ce9,45:1c1d20,100:0d1117&height=110&section=footer" alt="" width="100%" />`,
    `  <sub><a href="portfolio/README.md">${profile.en.docLabels.setup}</a> · <a href="portfolio/README.md">${profile.pt.docLabels.setup}</a></sub>`,
    `</div>`,
  ].join("\n");
}

export function generatedReadme(existing) {
  const from = existing.indexOf(start);
  const to = existing.indexOf(end);
  if (from < 0 || to < from || existing.lastIndexOf(start) !== from || existing.lastIndexOf(end) !== to) {
    throw new Error("O README deve conter um único par de marcadores gen:start e gen:end em ordem.");
  }
  const content = [header(), "<br>", about(), "---", featured(), "---", stack(), "---", stats(), "---", credentials(), "", portuguese(), "---", footer()].join("\n\n");
  return existing.slice(0, from) + start + "\n\n" + content + "\n\n" + existing.slice(to);
}

async function main() {
  const mode = process.argv[2];
  if (mode === "--expected-cv") {
    console.log(JSON.stringify({ pt: expectedResume("pt"), en: expectedResume("en") }));
    return;
  }
  if (mode && mode !== "--check") throw new Error(`Opção desconhecida: ${mode}`);
  const previous = (await readFile(readme, "utf8")).replaceAll("\r\n", "\n");
  const next = generatedReadme(previous);
  if (mode === "--check" && next !== previous) {
    throw new Error("O README diverge de content/. Execute npm run gen:docs.");
  }
  if (next !== previous) await writeFile(readme, next, "utf8");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
