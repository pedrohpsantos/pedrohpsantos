import { AboutPage } from "../../../components/InnerPages";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("pt", "about");

export default function Page() {
  return <AboutPage lang="pt" />;
}
