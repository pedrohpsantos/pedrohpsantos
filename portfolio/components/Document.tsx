import type { ReactNode } from "react";
import { preload } from "react-dom";
import type { Locale } from "../lib/site";
import { withBase } from "../lib/base";
import "../app/globals.css";

// Declared here, not in the stylesheet, because the font URL needs the prefix of the published site.
const fontFace = `@font-face{font-family:"Inter Tight";src:url("${withBase("/fonts/inter-tight-latin.woff2")}") format("woff2");font-weight:400 700;font-display:swap}`;

export function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
  preload(withBase("/fonts/inter-tight-latin.woff2"), { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return <html lang={lang === "pt" ? "pt-BR" : "en"}>
    <body>
      {/* React 19 hoists a style with href and precedence into <head>. */}
      <style href="inter-tight-face" precedence="default">{fontFace}</style>
      {children}
    </body>
  </html>;
}
