"use client";
import { useEffect, useId, useRef, useState } from "react";

type Step = { title: string; body: string };
type DiagramLabels = { heading: string; diagram: string; hint: string; simplified: string };

const NODE = { width: 200, height: 96, gap: 64, pad: 12 };

// The ordered list is the complete text equivalent and is rendered on the server.
// The SVG only highlights the stage chosen in the list; it never simulates processing.
export function ArchitectureDiagram({ project, steps, labels }: { project: string; steps: Step[]; labels: DiagramLabels }) {
  const [active, setActive] = useState<number | null>(null);
  const titleId = useId();
  const width = steps.length * NODE.width + (steps.length - 1) * NODE.gap + NODE.pad * 2;
  const height = NODE.height + NODE.pad * 2;
  return <section className="inner-architecture" id="arquitetura" aria-labelledby={`${titleId}-h`}>
    <h2 id={`${titleId}-h`}>{labels.heading}</h2>
    <p className="inner-caption">{labels.simplified} · {project}</p>
    <svg className="arch-diagram" viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby={titleId} data-active={active ?? "none"}>
      <title id={titleId}>{`${labels.diagram}: ${steps.map(step => step.title).join(" → ")}`}</title>
      <defs><marker id={`${titleId}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>
      {steps.map((step, index) => {
        const x = NODE.pad + index * (NODE.width + NODE.gap);
        return <g key={step.title}>
          {index > 0 && <line className="arch-edge" x1={x - NODE.gap + 6} x2={x - 6} y1={height / 2} y2={height / 2}
            markerEnd={`url(#${titleId}-arrow)`}/>}
          <g className="arch-node" data-state={active === null ? "idle" : active === index ? "on" : "off"}
            style={{ transformOrigin: `${x + NODE.width / 2}px ${height / 2}px` }}>
            <rect x={x} y={NODE.pad} width={NODE.width} height={NODE.height} rx="10"/>
            <text x={x + 18} y={NODE.pad + 32} className="arch-index">{String(index + 1).padStart(2, "0")}</text>
            <text x={x + 18} y={NODE.pad + 70} className="arch-title">{step.title}</text>
          </g>
        </g>;
      })}
    </svg>
    <p className="arch-hint">{labels.hint}</p>
    <ol>{steps.map((step, index) => <li key={step.title} data-state={active === index ? "on" : undefined}>
      <span className="inner-caption" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      <h3><button type="button" aria-pressed={active === index} onClick={() => setActive(active === index ? null : index)}>{step.title}</button></h3>
      <p>{step.body}</p>
    </li>)}</ol>
  </section>;
}

// Writes the transform directly on scroll; no React state per frame.
export function ReadingProgress({ label }: { label: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${ratio})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return <div className="reading-progress" aria-hidden="true" title={label}><div ref={bar}/></div>;
}
