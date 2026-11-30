import { ProjectPage, projectMetadata, projectParams, type ProjectRoute } from "../../../../components/InnerPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams();
}

export function generateMetadata({ params }: ProjectRoute) {
  return projectMetadata("en", params);
}

export default function Page({ params }: ProjectRoute) {
  return <ProjectPage lang="en" params={params} />;
}
