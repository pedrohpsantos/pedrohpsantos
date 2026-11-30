import { ContactPage } from "../../../components/InnerPages";
import { pageMeta } from "../../../lib/site";

export const metadata = pageMeta("pt", "contact");

export default function Page() {
  return <ContactPage lang="pt" />;
}
