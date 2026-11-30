import { Resume } from "../../../components/Resume";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("en", "resume");

export default function EnglishResume() {
  return <Resume locale="en" />;
}
