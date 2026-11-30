// Cover built from the case's own data: its documented stages, one scoped metric and its year.
// It replaces generic illustrations, so every visual on the site points back to real engineering content.
// Purely decorative (aria-hidden): the same information is always present as text next to it.
export type CoverData = {
  index: number;
  title: string;
  category: string;
  steps: string[];
  metric?: { value: string; label: string };
  fallback: string;
  year: string;
  art?: string;
};

import { withBase } from "../lib/base";

const tones = ["blue", "ink", "sand"] as const;

export function EvidenceCover({ cover, total }: { cover: CoverData; total: number }) {
  const tone = tones[cover.index % tones.length];
  return <div className={`evidence-cover tone-${tone}${cover.art ? " has-art" : ""}`} aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element -- static export, decorative SVG illustration */}
    {cover.art && <img className="ec-art" src={withBase(cover.art)} alt="" loading="lazy" decoding="async" />}
    <div className="ec-top"><span>{String(cover.index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span><span>{cover.category}</span></div>
    <p className="ec-title">{cover.title}</p>
    <ol className="ec-flow">{cover.steps.map(step => <li key={step}>{step}</li>)}</ol>
    <div className="ec-bottom">
      {cover.metric ? <><b>{cover.metric.value}</b><span>{cover.metric.label}</span></> : <span className="ec-fallback">{cover.fallback}</span>}
      <em>{cover.year}</em>
    </div>
  </div>;
}

type CaseLike = { title: string; category: string; flow: { title: string }[]; metrics: { value: string; label: string }[]; stack: string[]; year: string; art?: string };
export function coverOf(project: CaseLike, index: number): CoverData {
  return {
    index, title: project.title, category: project.category, year: project.year,
    steps: project.flow.map(step => step.title),
    metric: project.metrics[0], fallback: project.stack.slice(0, 4).join(" · "), art: project.art,
  };
}
