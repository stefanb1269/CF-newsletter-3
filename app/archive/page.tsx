import type { Metadata } from "next";
import Link from "next/link";
import { issues } from "@/content/issues";

export const metadata: Metadata = { title: "Archive" };

export default function ArchivePage() {
  return <main id="main-content" className="archive-page"><header><p>The permanent record</p><h1>Issue Archive</h1><h2>Every miracle, collapse and regrettable group-chat message—preserved.</h2></header><section className="archive-list"><article><div><span>2026</span><strong>Week 15</strong></div><div><p>Issue No. 15 · December 22, 2026</p><h2><a href="/issues/2026-week-15">A Very Odd Christmas</a></h2><p>Seven odd seeds, one exception. <a href="/issues/2026-week-15/b-league">B League →</a></p></div><a className="read-issue" href="/issues/2026-week-15">Read issue →</a></article><article><div><span>2026</span><strong>Week 14</strong></div><div><p>Issue No. 14 · December 15, 2026</p><h2><a href="/issues/2026-week-14">Cleared for Takeoff</a></h2><p>Taylor Park Boys take the top seed. Three promotion spots await in B League.</p></div><a className="read-issue" href="/issues/2026-week-14">Read issue →</a></article>{issues.map((issue) => <article key={issue.slug}><div><span>{issue.season}</span><strong>{issue.week}</strong></div><div><p>Issue No. {issue.issueNumber} · {issue.date}</p><h2><Link href={`/issues/${issue.slug}`}>{issue.headline}</Link></h2><p>{issue.deck}</p></div><Link className="read-issue" href={`/issues/${issue.slug}`}>Read issue →</Link></article>)}</section></main>;
}
