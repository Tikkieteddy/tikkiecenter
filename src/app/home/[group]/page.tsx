import { notFound } from "next/navigation";
import { ProjectHub, groups, type Group } from "@/components/hub/project-hub";

const groupKeys = Object.keys(groups) as Group[];

export function generateStaticParams() {
  return groupKeys.map((group) => ({ group }));
}

export default async function GroupPage({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  if (!groupKeys.includes(group as Group)) notFound();
  return <ProjectHub group={group as Group} />;
}
