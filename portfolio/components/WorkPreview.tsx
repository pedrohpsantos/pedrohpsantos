"use client";
import { EvidenceCover, type CoverData } from "./EvidenceCover";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";

type Work = {title:string;year:string;role:string;context:string;cover:CoverData;url:string};
export function WorkPreview({items, view, total}:{items: Work[];view:string;total:number}) {
  const stage = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [active,setActive] = useState<number|null>(null);
  const target = useRef({x:0,y:0});
  const pos = useRef({x:0,y:0});
  const follows = useRef(false);
  useEffect(() => {
    // Evaluated once, not on every pointer event.
    const query = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const sync = () => { follows.current = query.matches; };
    sync();
    query.addEventListener("change", sync);
    return () => { query.removeEventListener("change", sync); cancelAnimationFrame(raf.current); };
  }, []);
  // The preview eases toward the cursor with its own loop, which only runs while it is still catching up.
  // A CSS transition would restart on every pointer event.
  function tick() {
    const p = pos.current, t = target.current;
    p.x += (t.x - p.x) * .22;
    p.y += (t.y - p.y) * .22;
    if (stage.current) stage.current.style.transform = `translate3d(${p.x}px,${p.y}px,0)`;
    raf.current = Math.abs(t.x - p.x) > .4 || Math.abs(t.y - p.y) > .4 ? requestAnimationFrame(tick) : 0;
  }
  function track(e: PointerEvent, jump = false) {
    if (e.pointerType !== "mouse" || !follows.current) return;
    target.current = { x: e.clientX, y: e.clientY };
    if (jump) pos.current = { ...target.current };
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  }
  return <div className="work-preview" onPointerLeave={()=>setActive(null)} onPointerMove={e=>track(e)}>
    {items.map((item,i)=><a href={item.url} className="work-row" key={item.url} onPointerEnter={e=>{
      if(e.pointerType==="mouse"){track(e, active === null);setActive(i);}
    }}>
      <div className="work-mobile-cover"><EvidenceCover cover={item.cover} total={total}/></div>
      <h3>{item.title}</h3><span className="work-role">{item.role}</span><span className="work-year">{item.year}</span>
    </a>)}
    <div className="follow-position" ref={stage} aria-hidden="true"><div className="follow-preview" data-open={active !== null}>
      {/* All covers stay mounted (and their images decoded); the active one is switched by attribute, so a new row never creates DOM. */}
      {items.map((item,i)=><div className="follow-cover" data-active={active === i} key={item.url}><EvidenceCover cover={item.cover} total={total}/></div>)}
      <span>{view}</span>
    </div></div>
  </div>;
}
export function PauseMotion({pause,play}:{pause:string;play:string}) {
  const [paused,setPaused]=useState(false);
  return <button className="pause-motion" aria-label={paused?play:pause} aria-pressed={paused} onClick={()=>{
    const next=!paused;
    setPaused(next);
    document.documentElement.toggleAttribute("data-motion-paused",next);
    window.dispatchEvent(new Event("portfolio-motion-change"));
  }}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>;
}
