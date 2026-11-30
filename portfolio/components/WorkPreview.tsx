"use client";
import { EvidenceCover, type CoverData } from "./EvidenceCover";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";

type Work = {title:string;year:string;role:string;context:string;cover:CoverData;url:string};
export function WorkPreview({items, view, total}:{items: Work[];view:string;total:number}) {
  const stage = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [active,setActive] = useState<number|null>(null);
  const last = useRef({x:0,y:0});
  useEffect(()=>()=>cancelAnimationFrame(raf.current),[]);
  function track(e: PointerEvent) {
    if (e.pointerType !== "mouse" || !matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    last.current={x:e.clientX,y:e.clientY};
    if (raf.current) return;
    raf.current=requestAnimationFrame(()=>{
      raf.current=0;
      if(stage.current) stage.current.style.transform=`translate3d(${last.current.x}px,${last.current.y}px,0)`;
    });
  }
  return <div className="work-preview" onPointerLeave={()=>setActive(null)} onPointerMove={track}>
    {items.map((item,i)=><a href={item.url} className="work-row" key={item.url} onPointerEnter={e=>{
      if(e.pointerType==="mouse"){track(e);setActive(i);}
    }}>
      <div className="work-mobile-cover"><EvidenceCover cover={item.cover} total={total}/></div>
      <h3>{item.title}</h3><span className="work-role">{item.role}</span><span className="work-year">{item.year}</span>
    </a>)}
    <div className="follow-position" ref={stage} aria-hidden="true"><div className="follow-preview" data-open={active !== null}>
      {active !== null && <EvidenceCover cover={items[active].cover} total={total}/>}<span>{view}</span>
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
