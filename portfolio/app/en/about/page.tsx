import { AboutPage } from "../../../components/InnerPages";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("en", "about");

export default function Page() {
  return <AboutPage lang="en" />;
}
