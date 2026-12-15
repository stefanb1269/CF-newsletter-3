import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLeagueIssue, hasSeparateLeaguePages } from "@/components/newspaper-issue";
import { getIssue, issues } from "@/content/issues";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return issues.filter(hasSeparateLeaguePages).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue || !hasSeparateLeaguePages(issue)) notFound();
  return { title: `${issue.week} · B League`, description: issue.bLeague?.deck };
}

export default async function BLeaguePage({ params }: PageProps) {
  const { slug } = await params;
  const issue = getIssue(slug);
  if (!issue || !hasSeparateLeaguePages(issue)) notFound();
  return <BLeagueIssue issue={issue} />;
}
