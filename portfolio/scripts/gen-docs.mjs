import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { cases } from "../content/cases.mjs";
import { profile } from "../content/profile.mjs";
import { expectedResume } from "../components/resume-model.mjs";

const readme = new URL("../../README.md", import.meta.url);
const start = "<!-- gen:start -->";
const end = "<!-- gen:end -->";

// Visual layer of the GitHub profile: one idea per block, few moving parts. Facts come from content/,
// so the README cannot drift from the portfolio and the résumés. Every image service below answered when this was written.
const user = "pedrohpsantos";
const accent = "5A72F0";
const site = profile.en.website;
const pdf = `${site}Resume_Pedro_Henrique_Pereira_Santos.pdf`;
const typing = [
  "Applied AI & LLMs · RAG · Agents · OCR",
  "Tech Lead of Fatura Aberta @ AI Residency (UnB/Eldorado)",
  "Backend & AppSec · Python · FastAPI · TypeScript",
];
// Same categories as the author's original profile README, plus what the projects added (Terraform, GCP, Cloudflare).
const icons = [
  ["Languages", "py,ts,js,java,c,cpp,rust"],
  ["Backend & Web", "fastapi,nodejs,spring,react,nextjs,vite,tailwind"],
  ["Data", "postgres,redis,sqlite,supabase,firebase"],
  ["Infra & Tools", "docker,githubactions,terraform,gcp,cloudflare,linux,bash,git,raspberrypi"],
];
const aiBadges = [
  ["LLMs", "openai"], ["RAG", "databricks"], ["Agents · Google ADK", "google"], ["Ollama", "ollama"],
  ["Hugging Face", "huggingface"], ["Tesseract OCR", "googledocs"], ["Embeddings", "semanticweb"], ["Prompt engineering", "googlegemini"],
];

const q = value => encodeURIComponent(value);
const cell = value => value.replaceAll("|", "\\|").replaceAll("\n", " ");
const badge = (label, color, logo, url) =>
  `<a href="${url}"><img src="https://img.shields.io/badge/${q(label)}-${color}?style=flat-square&logo=${logo}&logoColor=white" alt="${label}" /></a>`;

function header() {
  const capsule = `https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,100:455ce9&height=170&section=header`
    + `&text=${q("Pedro Henrique Santos")}&fontSize=44&fontColor=ffffff&fontAlignY=34&animation=fadeIn`;
  const typed = `https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=19&duration=2800&pause=1200`
    + `&color=${accent}&background=00000000&center=true&vCenter=true&width=640&lines=${typing.map(q).join(";")}`;
  const p = profile.en;
  return [
    `<div align="center">`,
    `  <img src="${capsule}" alt="Pedro Henrique Santos" width="100%" />`,
    `  <a href="${site}"><img src="${typed}" alt="${typing.join(" · ")}" /></a>`,
    `  <p>`,
    `    ${badge("Portfolio", "455CE9", "githubpages", site)}`,
    `    ${badge("LinkedIn", "0A66C2", "linkedin", p.linkedin)}`,
    `    ${badge("Email", "1C1D20", "gmail", `mailto:${p.email}`)}`,
    `    ${badge("Résumé", "1C1D20", "readdotcv", pdf)}`,
    `  </p>`,
    `</div>`,
  ].join("\n");
}

function intro() {
  const p = profile.en;
  return [
    p.intro, "",
    p.readme.pitch, "",
    `🎯 **${p.objective}**`, "",
    `<sub>🇧🇷 Versão em português no [portfólio](${site}).</sub>`, "",
    "#### 🛰️ Now", "", ...p.readme.now.map(line => `- ${line}`),
  ].join("\n");
}

function work() {
  const cardOf = ({ slug, en }) => [
    `<td width="50%" valign="top">`, "",
    `**[${cell(en.title)}](${site}en/projects/${slug}/)** · <sub>${cell(en.position)}</sub><br>`,
    `${cell(en.card.tagline)}<br>`,
    `<sub>📊 ${cell(en.card.highlight)} · [code](${en.repo})</sub>`, "",
    `</td>`,
  ].join("\n");
  const rows = [];
  for (let i = 0; i < cases.length; i += 2) rows.push(["<tr>", ...cases.slice(i, i + 2).map(cardOf), "</tr>"].join("\n"));
  const more = profile.en.readme.more.map(item => `[${item.label}](${item.url}) <sub>${item.note}</sub>`).join(" · ");
  return [
    "#### 🧭 Selected work", "",
    "<table>", ...rows, "</table>", "",
    `<sub>Figures reported by the author; scope and conditions in each [case study](${site}en/work/).</sub>`, "",
    `**More on GitHub:** ${more}`,
  ].join("\n");
}

function toolbox() {
  const rows = icons.flatMap(([label, ids]) => [
    "<tr>", `<td><b>${label}</b></td>`,
    `<td><img src="https://skillicons.dev/icons?i=${ids}&theme=dark" height="40" alt="${ids.replaceAll(",", ", ")}" /></td>`, "</tr>",
  ]);
  const ai = aiBadges.map(([label, logo]) =>
    `<img src="https://img.shields.io/badge/${q(label)}-0d1117?style=flat-square&logo=${logo}&logoColor=${accent}" alt="${label}" />`);
  return [
    "#### 🧰 Toolbox", "",
    "<table>", ...rows, "<tr>", "<td><b>AI</b></td>", "<td>", ...ai, "</td>", "</tr>", "</table>",
  ].join("\n");
}

function activity() {
  const snake = `https://raw.githubusercontent.com/${user}/${user}/output/github-snake`;
  const cards = "profile-summary-card-output/github_dark";
  return [
    "#### 📈 Activity", "",
    `<div align="center">`,
    // Committed to this repository daily by .github/workflows/summary-cards.yml, so they render without a third-party API.
    `  <img src="${cards}/4-productive-time.svg" alt="Productive time: commits by hour of the day" />`,
    `  <img src="${cards}/2-most-commit-language.svg" alt="Top languages by commit" />`,
    `  <br><br>`,
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="${snake}-dark.svg" />`,
    `    <source media="(prefers-color-scheme: light)" srcset="${snake}.svg" />`,
    `    <img alt="Contribution snake" src="${snake}.svg" />`,
    `  </picture>`,
    `</div>`,
  ].join("\n");
}

function footer() {
  const p = profile.en;
  return [
    `<div align="center">`,
    `  <sub>${p.readme.offShort.join(" · ")} · ${p.certifications.slice(0, 2).join(" · ")}</sub>`,
    `  <h4><i>${p.quote}</i></h4>`,
    `  <img src="https://media.giphy.com/media/xTiIzJSKB4l7xTouE8/giphy.gif" width="600" alt="Obi-Wan Kenobi saying Hello there" />`,
    `  <br>`,
    `  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:455ce9,100:0d1117&height=90&section=footer" alt="" width="100%" />`,
    `</div>`,
  ].join("\n");
}

export function generatedReadme(existing) {
  const from = existing.indexOf(start);
  const to = existing.indexOf(end);
  if (from < 0 || to < from || existing.lastIndexOf(start) !== from || existing.lastIndexOf(end) !== to) {
    throw new Error("O README deve conter um único par de marcadores gen:start e gen:end em ordem.");
  }
  const content = [header(), intro(), work(), toolbox(), activity(), footer()].join("\n\n");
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
