import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { cases } from "../content/cases.mjs";
import { profile } from "../content/profile.mjs";
import { expectedResume } from "../components/resume-model.mjs";

const readme = new URL("../../README.md", import.meta.url);
const start = "<!-- gen:start -->";
const end = "<!-- gen:end -->";

function tableCell(value) {
  return value.replaceAll("|", "\\|").replaceAll("\n", " ");
}

function overview(locale) {
  const p = profile[locale];
  const l = p.docLabels;
  const now = p.experience.slice(0, 2).map(item => `- **${item.title}** · ${item.org} (${item.period}). ${item.body}`);
  const rows = cases.map(project => {
    const item = project[locale];
    const metric = item.metrics[0];
    const result = metric ? `**${metric.value}** · ${metric.label}` : item.summary;
    return `| [${tableCell(item.title)}](${item.repo}) | ${tableCell(item.position)} | ${tableCell(result)} |`;
  });
  return [
    `**${p.headline}**`, "", p.bio, "", p.objective, "",
    `[${l.pdfPt}](portfolio/public/curriculo-pedro-santos.pdf) · [${l.pdfEn}](portfolio/public/resume-pedro-santos.pdf) · [LinkedIn](${p.linkedin}) · [${p.email}](mailto:${p.email})`, "",
    `### ${l.now}`, "", ...now, "",
    `### ${l.projects}`, "", `| ${l.project} | ${l.role} | ${l.result} |`, "| --- | --- | --- |", ...rows, "",
    `### ${l.stack}`, "", p.stack.join(" · "), "",
    `### ${l.certifications}`, "", ...p.certifications.map(item => `- ${item}`), "",
    `### ${l.languages}`, "", p.languages.join(" · "),
  ].join("\n");
}

export function generatedReadme(existing) {
  const from = existing.indexOf(start);
  const to = existing.indexOf(end);
  if (from < 0 || to < from || existing.lastIndexOf(start) !== from || existing.lastIndexOf(end) !== to) {
    throw new Error("O README deve conter um único par de marcadores gen:start e gen:end em ordem.");
  }
  const content = [
    `# ${profile.en.name}`, "", overview("en"), "",
    "<details>", "<summary>Português</summary>", "", overview("pt"), "", "</details>", "",
    `[${profile.pt.docLabels.setup}](portfolio/README.md) · [${profile.en.docLabels.setup}](portfolio/README.md)`,
  ].join("\n");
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
