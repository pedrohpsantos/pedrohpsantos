import Image from "next/image";
import type { ReactNode } from "react";
import { profile, ui } from "../content/profile.mjs";
import { type Locale, type Page, pdfFor, urlFor } from "../lib/site";
import { withBase } from "../lib/base";
import { Clock, CopyEmail, Drawer } from "./SiteControls";
import { MotionEffects } from "./MotionEffects";

type Props = { lang: Locale; page: Page; slug?: string; title?: string; children: ReactNode };
export function SiteFrame({ lang, page, slug, title, children }: Props) {
  const words = ui[lang];
  const person = profile[lang];
  const alternate = lang === "pt" ? "en" : "pt";
  const primary = (["work", "about", "contact"] as const).map(key => ({
    label: words[key], url: urlFor(lang, key), current: page === key || (page === "case" && key === "work"),
  }));
  const switcher = <nav className="language-switch" aria-label={words.languages}>
    {(["pt", "en"] as const).map(code => <a href={urlFor(code, page, slug)} hrefLang={code} lang={code}
      aria-current={lang === code ? "page" : undefined} key={code}>{code.toUpperCase()}</a>)}
  </nav>;
  return <div className={`site-frame page-${page}`}>
    <a className="skip" href="#conteudo">{words.skip}</a>
    <header className="site-header">
      <a href={urlFor(lang, "home")} className="credit" aria-label={`${words.credit} — ${words.home}`}><span aria-hidden="true" className="copyright">©</span>
        <span className="credit-roll" aria-hidden="true"><span>{words.credit}</span><span>{person.shortName}</span></span></a>
      <div className="head-nav">
        <nav aria-label={words.nav} className="head-links">{primary.map(link => <a key={link.url} href={link.url} aria-current={link.current ? "page" : undefined}>{link.label}</a>)}
          <a href={pdfFor(lang)} download>{words.resume}</a></nav>
        {switcher}
      </div>
    </header>
    <Drawer labels={{ open: words.menu, close: words.close, navigation: words.nav, social: words.social }}
      links={[{ label: words.home, url: urlFor(lang,"home"), current: page === "home" }, ...primary, { label: words.resume, url: pdfFor(lang), current: false }]}
      alternate={{ code: alternate, url: urlFor(alternate,page,slug) }}
      socials={{ github: person.github, linkedin: person.linkedin, email: person.email }}/>
    {children}
    <footer className="site-footer" id="contato">
      <div className="footer-inner">
        {page !== "contact" && <div className="footer-invitation">
          <h2><span><Image src={withBase("/portrait/avatar.webp")} alt="" width={80} height={80}/>{words.together[0]}</span><span className="serif">{words.together[1]}</span></h2>
          <div className="footer-action-line"><a href={`mailto:${person.email}`} data-magnetic className="orb blue">{words.talk}</a></div>
        </div>}
        <div className="footer-contacts">
          <a className="pill dark" href={`mailto:${person.email}`}>{person.email}</a>
          <a className="pill dark" href={person.linkedin} rel="noopener noreferrer">LinkedIn</a>
          <a className="pill dark" href={person.github} rel="noopener noreferrer">GitHub</a>
          <CopyEmail email={person.email} labels={{copy:words.copy, done:words.copied, error:words.copyError}}/>
        </div>
      </div>
      <div className="footer-meta"><div><small>{words.version}</small><span>{words.folio}</span></div>
        <div><small>{words.clock}</small><Clock lang={lang}/></div>
        <div className="footer-social"><small>{words.social}</small><span><a href={person.github} rel="noopener noreferrer">GitHub</a> <a href={person.linkedin} rel="noopener noreferrer">LinkedIn</a></span></div>
      </div>
    </footer>
    <div className="curtain" aria-hidden="true" data-home={page === "home" ? "yes" : "no"}>
      <div className="curtain-label">{page === "home" ? words.greetings.map((g, i) => <span key={g} style={{animationDelay: (i*0.115) + "s"}}>{g}</span>) : <b>{title ?? (page === "case" ? words.work : words[page])}</b>}</div>
      <svg className="curtain-curve" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0 0H1000V4Q500 175 0 4Z"/></svg>
    </div>
    <MotionEffects/>
  </div>;
}
