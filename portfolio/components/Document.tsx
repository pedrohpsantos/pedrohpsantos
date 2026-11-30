import type { ReactNode } from "react";
import { preload } from "react-dom";
import type { Locale } from "../lib/site";
import "../app/globals.css";

export function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
  preload("/fonts/inter-tight-latin.woff2", { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang={lang === "pt" ? "pt-BR" : "en"}>
    <body>{children}</body>
  </html>;
}
