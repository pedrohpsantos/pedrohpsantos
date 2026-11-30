import { WorkPage } from "../../../components/InnerPages";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("en", "work");

export default function Page() {
  return <WorkPage lang="en" />;
}
