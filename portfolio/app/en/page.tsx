import { Home } from "../../components/Home";
import { pageMeta } from "../../lib/site";
export const metadata=pageMeta("en","home");
export default function Page(){ return <Home lang="en"/>; }
