import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { cases } from "../content/cases.mjs";
import { profile } from "../content/profile.mjs";
import { generatedReadme } from "./gen-docs.mjs";

const roles = {
  "fatura-aberta": ["Tech Lead e gerente do projeto", "Tech Lead and Project Manager"],
  "conform-ia": ["Tech Lead e Product Owner", "Tech Lead and Product Owner"],
  edtech: ["Product Owner e Tech Lead", "Product Owner and Tech Lead"],
  "ailab-facial": ["Co-criador", "Co-creator"],
  evidencia: ["Product Owner", "Product Owner"],
  elevadores: ["Desenvolvedor", "Developer"],
};
const docFields = ["resume", "download", "experience", "education", "certifications", "languages", "skills", "stack", "projects", "now", "role", "result", "project", "setup", "pdfPt", "pdfEn", "objective"];

function strings(record, fields) {
  for (const key of fields) {
    assert.equal(typeof record[key], "string", key);
    assert.ok(record[key].trim(), key);
  }
}

function list(value, name) {
  assert.ok(Array.isArray(value) && value.length > 0, name);
}

function stringList(value, name) {
  list(value, name);
  assert.ok(value.every(item => typeof item === "string" && item.trim()), name);
}

test("A curadoria preserva seis slugs e papéis confirmados nos dois idiomas", () => {
  assert.deepEqual(cases.map(project => project.slug), Object.keys(roles));
  for (const { slug, pt, en } of cases) {
    assert.deepEqual([pt.position, en.position], roles[slug], slug);
    assert.equal(pt.repo, en.repo, slug);
    assert.deepEqual(pt.filters, en.filters, slug);
    assert.deepEqual(pt.metrics.map(metric => metric.value.replace(",", ".")), en.metrics.map(metric => metric.value), slug);
    if (slug !== "elevadores") list(pt.metrics, slug);
    for (const project of [pt, en]) {
      strings(project, ["title", "category", "context", "summary", "position", "role", "year", "status", "repo"]);
      if ("team" in project) strings(project, ["team"]);
      assert.doesNotMatch(JSON.stringify(project), /n[ãa]o informad|not specified/i, slug);
      stringList(project.stack, slug);
      stringList(project.filters, slug);
      assert.ok(project.filters.every(item => ["ai", "backend", "systems"].includes(item)));
      for (const key of ["sections", "flow"]) {
        list(project[key], key);
        for (const item of project[key]) strings(item, ["title", "body"]);
      }
      assert.ok(Array.isArray(project.metrics));
      for (const metric of project.metrics) strings(metric, ["value", "label"]);
      strings(project.evidence, ["version", "scope", "resultsOrigin", "gap"]);
      list(project.sources, slug);
      assert.equal(new URL(project.repo).protocol, "https:");
      for (const item of project.sources) {
        strings(item, ["label", "url"]);
        assert.equal(new URL(item.url).protocol, "https:");
      }
    }
  }
});

test("Os dois perfis contêm trajetória, formação, contatos e as seções do currículo", () => {
  for (const person of [profile.pt, profile.en]) {
    strings(person, ["name", "shortName", "headline", "location", "email", "github", "linkedin", "intro", "about", "bio", "objective", "experimentsIntro"]);
    assert.match(person.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.equal(new URL(person.github).hostname, "github.com");
    assert.equal(new URL(person.linkedin).hostname, "www.linkedin.com");
    assert.equal(person.experience.length, 7);
    assert.equal(person.education.length, 3);
    for (const item of [...person.experience, ...person.education]) strings(item, ["title", "org", "period", "body"]);
    for (const key of ["certifications", "languages", "skills", "stack"]) stringList(person[key], key);
    assert.equal(person.help.length, 3);
    for (const item of person.help) strings(item, ["title", "body"]);
    assert.equal(person.experiments.length, 2);
    for (const item of person.experiments) {
      strings(item, ["title", "category", "summary", "url"]);
      assert.equal(new URL(item.url).protocol, "https:");
    }
    strings(person.docLabels, docFields);
  }
  assert.equal(profile.pt.email, profile.en.email);
});

test("Os blocos gerados no README reproduzem a fonte canônica", () => {
  const readme = readFileSync(new URL("../../README.md", import.meta.url), "utf8").replaceAll("\r\n", "\n");
  assert.equal(generatedReadme(readme), readme, "Execute npm run gen:docs para sincronizar o README.");
});

test("O texto e os links dos PDFs PT/EN conferem com a fonte canônica", () => {
  execFileSync(process.env.PYTHON || "python", ["scripts/export-cv.py", "--check"], {
    cwd: fileURLToPath(new URL("../", import.meta.url)), stdio: "pipe", encoding: "utf8",
  });
});

test("Chamadas de demonstração e pilares refletem a disponibilidade real e os cases existentes", () => {
  const slugs = new Set(cases.map(project => project.slug));
  for (const { slug, demo, pt } of cases) {
    assert.ok(["request", "local", "live", "closed", "code"].includes(demo?.kind), slug);
    if (demo.kind === "live") assert.equal(new URL(demo.url).protocol, "https:", slug);
    else assert.equal(demo.url, undefined, slug);
    if (demo.kind === "closed") assert.match(pt.status, /fechad/i, slug);
  }
  for (const lang of ["pt", "en"]) {
    assert.equal(profile[lang].pillars.length, 4, lang);
    for (const pillar of profile[lang].pillars) {
      strings(pillar, ["title", "body"]);
      assert.ok(pillar.cases.length > 0 && pillar.cases.every(slug => slugs.has(slug)), pillar.title);
    }
  }
});

test("Os textos curtos do README existem para cada case e para o perfil", () => {
  for (const { slug, en } of cases) strings(en.card, ["tagline", "highlight"], slug);
  const { readme } = profile.en;
  stringList(readme.now, "now");
  stringList(readme.offShort, "offShort");
  assert.ok(typeof readme.ai === "string" && readme.ai.trim());
  for (const item of readme.more) {
    strings(item, ["label", "url", "note"]);
    assert.equal(new URL(item.url).hostname, "github.com", item.label);
  }
});
