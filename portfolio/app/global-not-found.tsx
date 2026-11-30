import { Document } from "../components/Document";
import { ui } from "../content/profile.mjs";
import { urlFor } from "../lib/site";
export const metadata = { title: "404 · Pedro Henrique", robots: { index: false } };
export default function GlobalNotFound() {
  return <Document lang="pt"><main className="container not-found"><span>404</span><h1>{ui.pt.missing}</h1>
    <a className="pill outline" href={urlFor("pt", "home")}>{ui.pt.backHome}</a> <a lang="en" href={urlFor("en", "home")}>{ui.en.backHome}</a></main></Document>;
}
