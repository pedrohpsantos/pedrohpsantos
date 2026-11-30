import type { Metadata } from "next";
import { profile, ui } from "../content/profile.mjs";
import { withBase } from "./base";

export type Locale = "pt" | "en";
export type Page = "home" | "work" | "about" | "contact" | "resume" | "case";
const paths = {
  pt: { home: "/", work: "/trabalhos/", about: "/sobre/", contact: "/contato/", resume: "/curriculo/", case: "/projetos/" },
  en: { home: "/en/", work: "/en/work/", about: "/en/about/", contact: "/en/contact/", resume: "/en/resume/", case: "/en/projects/" },
};
export const publicOrigin = process.env.PORTFOLIO_URL?.trim() || null;
export const siteOrigin = new URL(publicOrigin ?? "http://127.0.0.1:4173");
// Path inside the site. Metadata uses it as is: Next resolves it against metadataBase, which carries the prefix.
function rawUrl(lang: Locale, page: Page, slug = "") {
  return paths[lang][page] + (page === "case" && slug ? slug + "/" : "");
}
// Link written into the page: includes the prefix of the published site.
export function urlFor(lang: Locale, page: Page, slug = "") {
  return withBase(rawUrl(lang, page, slug));
}
export function pdfFor(lang: Locale) {
  return withBase(lang === "pt" ? "/Curriculo_Pedro_Henrique_Pereira_Santos.pdf" : "/Resume_Pedro_Henrique_Pereira_Santos.pdf");
}
export function pageMeta(lang: Locale, page: Page, title?: string, description?: string, slug = ""): Metadata {
  const words = ui[lang];
  const heading = title ?? (page === "home" || page === "case" ? words.siteName : words[page]);
  const full = page === "home" ? words.siteName : heading + " — Pedro Henrique";
  const desc = description ?? profile[lang].headline;
  return {
    metadataBase: siteOrigin, title: full, description: desc, robots: { index: Boolean(publicOrigin), follow: true },
    alternates: {
      ...(publicOrigin ? { canonical: rawUrl(lang, page, slug) } : {}),
      languages: { "pt-BR": rawUrl("pt", page, slug), en: rawUrl("en", page, slug), "x-default": rawUrl("pt", page, slug) },
    },
    openGraph: { title: full, description: desc, locale: lang === "pt" ? "pt_BR" : "en_US", type: "website",
      images: [{ url: "/portrait/social.jpg", width: 1200, height: 630, alt: "Pedro Henrique" }] },
    icons: { icon: withBase("/marca.svg") },
  };
}
