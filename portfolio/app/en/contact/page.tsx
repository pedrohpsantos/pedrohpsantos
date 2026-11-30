import { ContactPage } from "../../../components/InnerPages";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("en", "contact");

export default function Page() {
  return <ContactPage lang="en" />;
}
