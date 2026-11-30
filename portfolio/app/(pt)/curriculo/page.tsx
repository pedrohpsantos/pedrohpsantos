import { Resume } from "../../../components/Resume";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("pt", "resume");

export default function Curriculum() {
  return <Resume locale="pt" />;
}
