"use client";
import { useEffect, useRef, useState } from "react";
import { Copy, Globe2, X } from "lucide-react";
import type { Locale } from "../lib/site";

type DrawerProps = {
  labels: { open: string; close: string; navigation: string; social: string };
  links: { label: string; url: string; current: boolean }[];
  alternate: { code: string; url: string };
  socials: { github: string; linkedin: string; email: string };
};
export function Drawer({ labels, links, alternate, socials }: DrawerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return <>
    <button className="burger" type="button" ref={trigger} aria-label={labels.open} aria-expanded={open}
      aria-controls="drawer" data-magnetic onClick={() => { dialog.current?.showModal(); setOpen(true); }}>
      <span aria-hidden="true"/><span aria-hidden="true"/></button>
    <dialog id="drawer" ref={dialog} className="drawer" aria-label={labels.navigation}
      onClose={() => { setOpen(false); trigger.current?.focus({preventScroll:true}); }}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="drawer-panel">
        <button className="drawer-close" type="button" onClick={() => dialog.current?.close()} aria-label={labels.close}><X/></button>
        <small>{labels.navigation}</small>
        <nav className="drawer-links" aria-label={labels.navigation}>
          {links.map(link => <a key={link.url} href={link.url} aria-current={link.current ? "page" : undefined}>{link.label}</a>)}
        </nav>
        <div className="drawer-bottom"><small>{labels.social}</small><div className="drawer-social">
          <a href={socials.github} rel="noopener noreferrer">GitHub</a><a href={socials.linkedin} rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${socials.email}`}>E-mail</a>
          <a lang={alternate.code} hrefLang={alternate.code} href={alternate.url}><Globe2 size={16}/>{alternate.code.toUpperCase()}</a>
        </div></div>
      </div>
    </dialog>
  </>;
}
export function Clock({lang}:{lang: Locale}) {
  const [value, setValue] = useState("UTC−03:00");
  useEffect(() => {
    const format = new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-GB", {
      timeZone:"America/Sao_Paulo", hour:"2-digit", minute:"2-digit", hourCycle:"h23",
    });
    function tick() { setValue(format.format(new Date()) + " · BRT"); }
    const first = window.setTimeout(tick,0);
    const interval = window.setInterval(tick,15000);
    return () => { clearTimeout(first); clearInterval(interval); };
  }, [lang]);
  return <span>{value}</span>;
}
export function CopyEmail({email, labels}:{email:string; labels:{copy:string;done:string;error:string}}) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try { await navigator.clipboard.writeText(email); setStatus(labels.done); }
    catch { setStatus(labels.error); }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3000);
  }
  return <div className="copy-control"><button type="button" onClick={copy}><Copy size={15}/>{labels.copy}</button>
    <span role="status">{status}</span></div>;
}
