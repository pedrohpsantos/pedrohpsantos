import type { Metadata } from "next";
import { profile, ui } from "../content/profile.mjs";

export type Locale = "pt" | "en";
export type Page = "home" | "work" | "about" | "contact" | "resume" | "case";
const paths = {
  pt: { home: "/", work: "/trabalhos/", about: "/sobre/", contact: "/contato/", resume: "/curriculo/", case: "/projetos/" },
  en: { home: "/en/", work: "/en/work/", about: "/en/about/", contact: "/en/contact/", resume: "/en/resume/", case: "/en/projects/" },
};
export const publicOrigin = process.env.PORTFOLIO_URL?.trim() || null;
export const siteOrigin = new URL(publicOrigin ?? "http://127.0.0.1:4173");
export function urlFor(lang: Locale, page: Page, slug = "") {
  return paths[lang][page] + (page === "case" && slug ? slug + "/" : "");
}
export function pdfFor(lang: Locale) {
  return lang === "pt" ? "/Curriculo_Pedro_Henrique_Pereira_Santos.pdf" : "/Resume_Pedro_Henrique_Pereira_Santos.pdf";
}
export function pageMeta(lang: Locale, page: Page, title?: string, description?: string, slug = ""): Metadata {
  const words = ui[lang];
  const heading = title ?? (page === "home" || page === "case" ? words.siteName : words[page]);
  const full = page === "home" ? words.siteName : heading + " — Pedro Henrique";
  const desc = description ?? profile[lang].headline;
  return {
    metadataBase: siteOrigin, title: full, description: desc, robots: { index: Boolean(publicOrigin), follow: true },
    alternates: {
      ...(publicOrigin ? { canonical: urlFor(lang, page, slug) } : {}),
      languages: { "pt-BR": urlFor("pt", page, slug), en: urlFor("en", page, slug), "x-default": urlFor("pt", page, slug) },
    },
    openGraph: { title: full, description: desc, locale: lang === "pt" ? "pt_BR" : "en_US", type: "website",
      images: [{ url: "/portrait/social.jpg", width: 1200, height: 630, alt: "Pedro Henrique" }] },
    icons: { icon: "/marca.svg" },
  };
}
