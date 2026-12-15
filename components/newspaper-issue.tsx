import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { issues, type Issue } from "@/content/issues";
import { PlayoffRoadmap } from "@/components/playoff-roadmap";
import { PlayoffCountdown } from "@/components/playoff-countdown";

export function IssueHeader({ issue }: { issue: Issue }) { return <div className="issue-meta"><span>Vol. IX · No. {issue.issueNumber}</span><strong>{issue.week} · {issue.season}</strong><span>{issue.date}</span></div>; }

export function Scoreboard({ issue }: { issue: Issue }) { return <section className="section-block" aria-labelledby="scoreboard-title"><div className="section-title"><span>{issue.issueNumber === 12 ? "Completed Jobs" : "Results"}</span><h2 id="scoreboard-title">{issue.issueNumber === 12 ? "Mission Board" : "The Scoreboard"}</h2></div><div className="score-grid">{issue.results.map((game) => { const awayWins = game.awayScore > game.homeScore; return <article className="matchup" key={game.away}><div><span className={awayWins ? "winner" : ""}>{game.away}</span><strong>{game.awayScore.toFixed(2)}</strong></div><div><span className={!awayWins ? "winner" : ""}>{game.home}</span><strong>{game.homeScore.toFixed(2)}</strong></div>{game.note && <p>{game.note}</p>}</article>; })}</div></section>; }

const playoffStatusLabel = {
  "one-seed": "Clinched No. 1 seed",
  bye: "Clinched bye",
  clinched: "Clinched playoffs",
  eliminated: "Eliminated from winners bracket",
} as const;

export function StandingsTable({ issue }: { issue: Issue }) {
  const statuses = [...new Set(issue.standings.flatMap((row) => row.playoffStatus ? [row.playoffStatus] : []))];
  return <section className="standings" aria-labelledby="standings-title">
    <div className="section-title compact"><span>After {issue.week} · Median {issue.median}</span><h2 id="standings-title">Standings</h2></div>
    <div className="table-wrap"><table><thead><tr><th>#</th><th>Club</th><th>Rec.</th><th>PF</th><th>PA</th></tr></thead><tbody>{issue.standings.map((row) => <tr key={row.team} className={row.playoffStatus ? `standing-${row.playoffStatus}` : undefined}><td>{row.rank}</td><th><span className="standing-club">{row.team}{row.playoffStatus && <i className={`playoff-marker marker-${row.playoffStatus}`} aria-label={playoffStatusLabel[row.playoffStatus]}>{row.playoffStatus === "eliminated" ? "−" : "✓"}</i>}</span></th><td>{row.record}</td><td>{row.points.toFixed(2)}</td><td>{row.pointsAgainst.toFixed(2)}</td></tr>)}</tbody></table></div>
    {statuses.length > 0 && <div className="playoff-legend" aria-label="Playoff status legend">{statuses.map((status) => <span key={status}><i className={`playoff-marker marker-${status}`}>{status === "eliminated" ? "−" : "✓"}</i>{playoffStatusLabel[status]}</span>)}</div>}
  </section>;
}

export function PowerRankings({ issue }: { issue: Issue }) { return <section className="rankings" aria-labelledby="rankings-title"><div className="section-title compact"><span>Editorial Board · Momentum, not standings</span><h2 id="rankings-title">{issue.issueNumber === 12 ? "Most Wanted" : "Power Rankings"}</h2></div>{issue.rankings.map((row) => <article key={row.team}><b>{row.rank}</b><div><h3>{row.team} {row.movement && <em>{row.movement}</em>}</h3><p>{row.blurb}</p></div></article>)}</section>; }

export function WeeklyAwards({ issue }: { issue: Issue }) { return <section className="awards section-block" aria-labelledby="awards-title"><div className="section-title"><span>Honor & Infamy</span><h2 id="awards-title">{issue.issueNumber === 12 ? "Mission Passed" : "The Weekly Laurels"}</h2></div><div className="award-grid">{issue.awards.map((award) => <article key={award.label}><span>{award.label}</span><h3>{award.winner}</h3><p>{award.detail}</p></article>)}</div></section>; }

function BumpChart({ issue }: { issue: Issue }) {
  if (!issue.bumpChart) return null;
  return <section className="bump-chart section-block" aria-labelledby="bump-chart-title">
    <div className="section-title"><span>Season Movement · {issue.issueNumber === 13 ? "Weeks 1–13" : "Weeks 1–11"}</span><h2 id="bump-chart-title">Race Through the Ranks</h2></div>
    <figure>
      <Image src={issue.bumpChart.image} alt={issue.bumpChart.alt} width={1600} height={2100}/>
      <figcaption>{issue.bumpChart.caption}</figcaption>
    </figure>
  </section>;
}

function ManagerEfficiency({ issue }: { issue: Issue }) {
  if (!issue.managerEfficiency) return null;
  const logos: Record<string, { image: string; x: number; y: number }> = {
    "Drake It Till You Make It": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:925 },
    "Achanesaw Massacre": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:1150 },
    "Taylor Park Boys": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:700 },
    "RI Lion’s": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:1680 },
    "Show Me Your Tet": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:1600 },
    "Show Me Your TET": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:1600 },
    "Cooking Up Collusion": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:1375 },
    "Cooking up Collusion": { image:"/issues/2026-week-07/a-league-standings-top.png", x:150, y:1375 },
    "Team PatSmear": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:1450 },
    "Colonel Corn": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:1220 },
    "Gibbs Me Her Kittle": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:550 },
    "Let’s Cut to the Chase": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:1000 },
    "Brown Rice": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:780 },
    "The Price Is Right": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:1900 },
    "The Price is Right": { image:"/issues/2026-week-07/a-league-standings-bottom.png", x:150, y:1900 },
  };
  const rows = [...issue.managerEfficiency].sort((a, b) => b.score - a.score);
  const highestOptimal = Math.max(...rows.map((row) => row.optimal));
  return <section className="efficiency-desk section-block" aria-labelledby="efficiency-title">
    <header className="efficiency-mast">
      <span>{issue.week} · Team Performance</span>
      <h2 id="efficiency-title">Leaving Points on the Table</h2>
      <p>Ranked by actual points scored. Each orange bar shows the share of that manager&apos;s best legal lineup that reached the field.</p>
    </header>
    <div className="efficiency-list">{rows.map((row, index) => {
      const left = row.optimal - row.score;
      const logo = logos[row.team];
      const logoStyle = logo ? {
        "--logo-image": `url(${logo.image})`,
        "--logo-x": `${30 - logo.x * .6}px`,
        "--logo-y": `${30 - logo.y * .6}px`,
        "--logo-mobile-x": `${23 - logo.x * .46}px`,
        "--logo-mobile-y": `${23 - logo.y * .46}px`,
      } as CSSProperties : undefined;
      return <article key={row.team}>
        <b className="efficiency-rank">{index + 1}</b>
        <div className="efficiency-mark" style={logoStyle} role="img" aria-label={`${row.team} logo`}/>
        <div className="efficiency-card">
          <div className="efficiency-name"><h3>{row.team}</h3><span>{row.manager}</span></div>
          <div className="efficiency-track" style={{width:`${(row.optimal / highestOptimal) * 100}%`}} aria-label={`${row.efficiency.toFixed(1)} percent lineup efficiency`}>
            <i style={{width:`${row.efficiency}%`}}/>
            <strong>{row.score.toFixed(2)} <small>of {row.optimal.toFixed(2)} MAX</small></strong>
          </div>
          <div className="efficiency-foot"><b>{row.efficiency.toFixed(1)}% efficient</b><span>{left.toFixed(2)} points left</span></div>
        </div>
      </article>;
    })}</div>
  </section>;
}

function PositionLeaders({ issue }: { issue: Issue }) { return <section className="leaders section-block" aria-labelledby="leaders-title"><div className="section-title"><span>Players of the Week</span><h2 id="leaders-title">The {issue.week} Position Leaders</h2></div><div className="leader-grid">{issue.leaders.map((leader) => <article key={leader.position}><b>{leader.position}</b><div><h3>{leader.player}</h3><p>{leader.team}</p><strong>{leader.points.toFixed(2)}</strong></div></article>)}</div></section>; }

function HistoryLedger({ issue }: { issue: Issue }) { return <section className="history section-block" aria-labelledby="history-title"><div className="section-title"><span>Year XVI</span><h2 id="history-title">The Active-Member Ledger</h2></div><p className="section-intro">The established A League résumés entering the 2026 season.</p><div className="table-wrap"><table><thead><tr><th>Manager</th><th>Current Club</th><th>Titles</th><th>Playoffs</th><th>Historical Note</th></tr></thead><tbody>{issue.history.map((row) => <tr key={row.manager}><th>{row.manager}</th><td>{row.club}</td><td>{row.titles}</td><td>{row.playoffs}</td><td>{row.note}</td></tr>)}</tbody></table></div></section>; }

function Spotlight({ issue }: { issue: Issue }) { if (!issue.spotlight) return null; const feature = issue.spotlight; return <section className="spotlight section-block"><div className="spotlight-head"><span>{feature.kicker}</span><h2>{feature.headline}</h2><p>{feature.deck}</p></div><div className="spotlight-body"><div>{feature.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="spotlight-stats">{feature.stats.map((stat) => <article key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div></div></section>; }

function PhotoFeature({ issue }: { issue: Issue }) { if (!issue.photoFeature) return null; const feature = issue.photoFeature; return <section className="photo-feature section-block"><div className="section-title"><span>{feature.kicker}</span><h2>{feature.headline}</h2></div><div className="photo-feature-grid"><figure><Image src={feature.image} alt={feature.alt} width={1536} height={2048}/><figcaption>{feature.caption}</figcaption></figure><p>{feature.body}</p></div></section>; }

function PanicMeter({ issue }: { issue: Issue }) { if (!issue.panicMeter) return null; return <section className="panic section-block"><div className="section-title"><span>Losing-Streak Surveillance</span><h2>{issue.issueNumber === 12 ? "Wanted Level" : "The Panic Meter"}</h2></div><div className="panic-grid">{issue.panicMeter.map((entry) => <article key={entry.team}><div><h3>{entry.team}</h3><strong>{entry.level}</strong></div><div className="panic-dots" aria-label={`${entry.score} out of 5 panic level`}>{[1,2,3,4,5].map((dot) => <i className={dot <= entry.score ? "hot" : ""} key={dot}/>)}</div><p>{entry.detail}</p></article>)}</div></section>; }

function NoMedian({ issue }: { issue: Issue }) { if (!issue.noMedian) return null; const feature = issue.noMedian; return <section className="no-median section-block"><div className="section-title"><span>Alternate Universe</span><h2>If the Median Didn’t Exist</h2></div><p className="section-intro">{feature.intro}</p><div className="alternate-grid"><div className="table-wrap"><table><thead><tr><th>#</th><th>Club</th><th>H2H</th><th>Official</th><th>Median Wins</th></tr></thead><tbody>{feature.standings.map((row) => <tr key={row.team}><td>{row.rank}</td><th>{row.team}</th><td>{row.record}</td><td>{row.official}</td><td>{row.medianEffect}</td></tr>)}</tbody></table></div><div className="median-notes">{feature.notes.map((note) => <article key={note.headline}><h3>{note.headline}</h3><p>{note.body}</p></article>)}</div></div></section>; }

function LuckFile({ issue }: { issue: Issue }) { if (!issue.luckFile) return null; const feature = issue.luckFile; return <section className="luck-file section-block"><div><span>Chronicle Investigation</span><h2>{feature.headline}</h2><p className="luck-deck">{feature.deck}</p><p>{feature.conclusion}</p></div><div className="table-wrap"><table><thead><tr><th>Week</th><th>Decision</th><th>Margin</th></tr></thead><tbody>{feature.rows.map((row) => <tr key={`${row.week}-${row.decision}`}><td>{row.week}</td><th>{row.decision}</th><td>{row.margin}</td></tr>)}</tbody></table></div></section>; }

function BLeague({ issue, showBanner = true }: { issue: Issue; showBanner?: boolean }) {
  if (!issue.bLeague) return null;
  const feature = issue.bLeague;

  return <section id="b-league-promotion" className="b-league section-block">
    {showBanner && <div className="b-league-banner"><span>Chestnut Farms B League · Promotion Desk</span><h2>{feature.headline}</h2><p>{feature.deck}</p></div>}
    {feature.results && <div className="b-scoreboard"><header><span>{issue.issueNumber === 13 ? "Week 13 Final Scores" : "Week 12 Mission Reports"}</span><strong>{feature.median && `Median ${feature.median}`}</strong></header><div className="score-grid">{feature.results.map((game) => { const awayWins = game.awayScore > game.homeScore; return <article className="matchup" key={`${game.away}-${game.home}`}><div><span className={awayWins ? "winner" : ""}>{game.away}</span><strong>{game.awayScore.toFixed(2)}</strong></div><div><span className={!awayWins ? "winner" : ""}>{game.home}</span><strong>{game.homeScore.toFixed(2)}</strong></div>{game.note && <p>{game.note}</p>}</article>; })}</div></div>}
    {issue.issueNumber === 13 && <figure className="b-league-bump-chart">
      <Image src="/issues/2026-week-13/b-league-bump-chart.png" alt="Chestnut Farms B League Race Through the Ranks standings movement from Week 1 through Week 13" width={1713} height={2048} unoptimized/>
      <figcaption>B League · Official movement through Week 13</figcaption>
    </figure>}
    <div className="b-league-grid"><div className="table-wrap"><table><thead><tr><th>#</th><th>Club / Manager</th><th>Rec.</th><th>PF</th><th>PA</th><th>Move</th></tr></thead><tbody>{feature.standings.map((row) => <tr key={row.team}><td>{row.rank}</td><th>{row.team}<small>{row.manager}</small></th><td>{row.record}</td><td>{row.points.toFixed(2)}</td><td>{row.pointsAgainst.toFixed(2)}</td><td>{row.movement}</td></tr>)}</tbody></table></div><div className="promotion-watch">{feature.watch.map((story) => <article key={story.headline}><span>{story.label}</span><h3>{story.headline}</h3><p>{story.body}</p></article>)}</div></div>
  </section>;
}

function PlayoffBracket({ issue }: { issue: Issue }) {
  if (!issue.playoffBracket) return null;
  const bracket = issue.playoffBracket;
  return <section className="playoff-bracket section-block" aria-labelledby="bracket-title">
    <header><span>The Final Heist · Current Bracket</span><h2 id="bracket-title">{bracket.title}</h2><p>{bracket.deck}</p></header>
    <div className="bracket-board">
      <div className="bracket-round round-one"><h3>Round 1 <small>Week 15</small></h3>{bracket.roundOne.map((game) => <article key={`${game.highSeed}-${game.lowSeed}`}><div><b>{game.highSeed}</b><strong>{game.highTeam}</strong></div><div><b>{game.lowSeed}</b><strong>{game.lowTeam}</strong></div></article>)}</div>
      <div className="bracket-round round-two"><h3>Round 2 <small>Week 16 · Re-seed</small></h3><article className="bracket-placeholder"><div>Highest remaining seed</div><div>Lowest remaining seed</div></article><article className="bracket-placeholder"><div>Middle remaining seed</div><div>Middle remaining seed</div></article></div>
      <div className="bracket-round bracket-final"><h3>Finals <small>Week 17</small></h3><article className="bracket-placeholder"><div>Semifinal winner</div><div>Semifinal winner</div></article><strong>Championship</strong></div>
    </div>
    <p className="bracket-note">{bracket.note}</p>
  </section>;
}

function StockMarket({ issue }: { issue: Issue }) { if (!issue.stockMarket) return null; const gta = issue.issueNumber === 12; return <section className="stock-market section-block"><div className="section-title"><span>{gta ? "Street Reputation" : "Closing Bell"}</span><h2>{gta ? "Respect Gained / Lost" : "Stock Up / Stock Down"}</h2></div><div className="stock-grid"><div><h3>▲ {gta ? "Respect Gained" : "Stock Up"}</h3>{issue.stockMarket.up.map((entry) => <article key={entry.team}><strong>{entry.team}</strong><span>{entry.detail}</span></article>)}</div><div><h3>▼ {gta ? "Respect Lost" : "Stock Down"}</h3>{issue.stockMarket.down.map((entry) => <article key={entry.team}><strong>{entry.team}</strong><span>{entry.detail}</span></article>)}</div></div></section>; }

function PlayoffRace({ issue }: { issue: Issue }) {
  if (!issue.playoffRace) return null;
  const race = issue.playoffRace;
  return <section className="family-race section-block">
    <header><span>A League · Final Sunday</span><h2>Who Gets a Seat?</h2><p>Start with the teal card for the team, then read downward. Every line joined by <b>AND</b> must happen; <b>OR</b> marks an alternate route.</p></header>
    <div className="made-row"><strong>Already seated</strong>{race.locked.map((team) => <span key={team}>✓ {team}</span>)}<em>WHACKED · {race.eliminated}</em></div>
    <div className="path-grid">{race.contenders.map((team) => <article key={team.team}><div className="path-rank"><b>{team.seed}</b><span>Current seed</span></div><header><h3>{team.team}</h3><p>{team.manager} · {team.record}</p></header><ul>{team.path.map((step) => <li key={step}>{step}</li>)}</ul></article>)}</div>
  </section>;
}

function BLeagueRace({ issue }: { issue: Issue }) {
  if (!issue.bLeagueRace) return null;
  const race = issue.bLeagueRace;
  return <section className="last-chair section-block">
    <div className="last-chair-mast"><span>Chestnut Farms B League</span><h2>{race.headline}</h2><p>{race.deck}</p></div>
    <p className="last-chair-intro">{race.intro}</p>
    <div className="b-clinched"><strong>Seven made teams</strong>{race.clinched.map((team) => <span key={team}>✓ {team}</span>)}</div>
    <div className="chair-grid">{race.contenders.map((team) => <article key={team.team}><span>No. {team.seed}</span><h3>{team.manager}</h3><h4>{team.team} · {team.record}</h4><b>{team.label}</b><ul>{team.path.map((step) => <li key={step}>{step}</li>)}</ul></article>)}</div>
  </section>;
}

function TrafficJam({ issue }: { issue: Issue }) { if (!issue.trafficJam) return null; const feature = issue.trafficJam; return <section className="traffic-jam section-block"><div className="section-title"><span>Standings Analysis</span><h2>The Great {issue.week} Traffic Jam</h2></div><p className="section-intro">{feature.intro}</p><div className="traffic-stats">{feature.stats.map((stat) => <article key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></article>)}</div><div className="traffic-copy">{feature.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>; }

function PerformanceDesk({ issue }: { issue: Issue }) { if (!issue.performanceDesk) return null; const desk = issue.performanceDesk; const column = (title: string, entries: typeof desk.boom) => <div><h3>{title}</h3>{entries.map((entry) => <article key={`${title}-${entry.player}`}><div><strong>{entry.player}</strong><b>{entry.points}</b></div><p>{entry.detail}</p></article>)}</div>; return <><TradeGuide issue={issue}/><section className="performance-desk section-block"><div className="section-title"><span>Lineup Forensics</span><h2>Boom, Bust &amp; Bench</h2></div><div className="performance-grid">{column("BOOM", desk.boom)}{column("BUST", desk.bust)}{column("BENCH", desk.bench)}</div></section></>; }

function NewsDesk({ issue }: { issue: Issue }) { if (!issue.newsDesk) return null; return <section className="news-desk section-block"><div className="section-title"><span>Around the League</span><h2>News, Notes &amp; Public Humiliation</h2></div><div className="story-grid">{issue.newsDesk.map((story) => <article key={story.headline}><span>{story.section}</span><h3>{story.headline}</h3><p>{story.body}</p></article>)}</div></section>; }

function CommissionerReview({ issue }: { issue: Issue }) { if (!issue.commissionerReview) return null; const review = issue.commissionerReview; return <section className="commissioner-review section-block"><header><span>Commissioner&apos;s Review</span><h2>{review.headline}</h2><p>{review.deck}</p></header><div>{review.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><strong>{review.ruling}</strong></section>; }

function TradeGuide({ issue }: { issue: Issue }) { if (!issue.tradeGuide) return null; const guide = issue.tradeGuide; return <section className="trade-guide section-block"><div className="trade-mast"><span>The Sunday Funnies · Ages 5–12 Managers</span><h2>{guide.headline}</h2><p>{guide.deck}</p></div><div className="trade-lessons">{guide.lessons.map((lesson) => <article key={lesson.number}><b>{lesson.number}</b><div><span>{lesson.example}</span><h3>{lesson.headline}</h3><p>{lesson.body}</p></div></article>)}</div><p className="trade-footer">{guide.footer}</p></section>; }

function InjuryReport({ issue }: { issue: Issue }) { if (!issue.injuryReport) return null; const report = issue.injuryReport; return <section className="injury-report section-block"><header><span>NFL Fantasy Medical Desk</span><h2>{report.headline}</h2><blockquote>{report.quote}</blockquote><p>{report.intro}</p></header><div className="injury-groups">{report.groups.map((group) => <section key={group.label}><h3>{group.label}</h3><ul>{group.injuries.map((item) => <li key={item.player}><div><strong>{item.player}</strong><span>{item.position}</span></div><p><b>{item.injury}</b> {item.impact}</p></li>)}</ul></section>)}</div><aside className="return-note"><span>{report.returnNote.label ?? "Notable Return"}</span><h3>{report.returnNote.player}</h3><p>{report.returnNote.detail}</p></aside></section>; }

function NFLFeature({ issue }: { issue: Issue }) {
  if (!issue.nflFeature) return null;
  const feature = issue.nflFeature;
  return <section className="nfl-feature section-block">
    <header><span>{feature.kicker}</span><h2>{feature.headline}</h2><p>{feature.deck}</p></header>
    <div className="nfl-feature-copy">{feature.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
    <div className="nfl-moves">{feature.moves.map((move) => <article key={move.player}><strong>{move.player}</strong><span>→ {move.destination}</span><b>{move.return}</b></article>)}</div>
    <div className="nfl-destinations"><h3>{feature.destinationHeading ?? "Jonathan Taylor Landing Board"}</h3>{feature.destinations.map((destination, index) => <article key={destination.team}><b>{index + 1}</b><div><strong>{destination.team}</strong><p>{destination.fit}</p></div></article>)}</div>
    <blockquote>{feature.closing}</blockquote>
  </section>;
}

function isLegacyEdition(issue: Issue) {
  return issue.season < 2026 || (issue.season === 2026 && issue.issueNumber < 14);
}

export function hasSeparateLeaguePages(issue: Issue) {
  return !isLegacyEdition(issue) && Boolean(issue.bLeague);
}

function LeagueNavigation({ issue, active }: { issue: Issue; active: "a" | "b" }) {
  const issuePath = `/issues/${issue.slug}`;
  return (
    <nav className="league-navigation" aria-label="Leagues in this issue">
      <Link href={issuePath} aria-current={active === "a" ? "page" : undefined}>A League</Link>
      <Link href={`${issuePath}/b-league`} aria-current={active === "b" ? "page" : undefined}>B League</Link>
    </nav>
  );
}

export function BLeagueIssue({ issue }: { issue: Issue }) {
  return (
    <main id="main-content" className="paper">
      <IssueHeader issue={issue} />
      <LeagueNavigation issue={issue} active="b" />
      <header className="front-page-head">
        <p>{issue.week} · B League</p>
        <h1>{issue.bLeague?.headline}</h1>
        <h2>{issue.bLeague?.deck}</h2>
      </header>
      <BLeagueRace issue={issue} />
      <BLeague issue={issue} showBanner={false} />
      <nav className="issue-nav" aria-label="Issue navigation">
        <Link href="/archive">View the archive</Link>
      </nav>
    </main>
  );
}

export function NewspaperIssue({ issue }: { issue: Issue }) {
  const upcoming = issue.comingSunday ?? (issue.issueNumber === 9
    ? { title: "Week 10: First Place Goes Head-to-Head", body: "Stefan and Darren finally meet with the top of the standings directly at stake. The next issue follows the collision and every playoff ripple behind it." }
    : issue.issueNumber === 8
      ? { title: "Week 9: Can Anyone Match 206?", body: "Stefan and Darren share the best record, five teams remain within four scoring decisions and the trade deadline could move Jonathan Taylor before the next issue." }
      : issue.issueNumber === 7
        ? { title: "Week 8: The Four-Way Collision", body: "Four clubs share first place, Derric is one result behind and the league has officially run out of comfortable Sundays." }
        : issue.issueNumber === 4
          ? { title: "Week 5: The Race Tightens", body: "Nate and Jake share the best record, Stefan owns the points lead, and Derric has announced himself with the season’s first 200-point game." }
          : issue.issueNumber === 3
            ? { title: "Week 4: Can Anybody Catch Nate?", body: "The league’s only perfect club faces another test while Jake rebuilds without Achane and Jon tries to turn a great escape into a sustained run." }
            : issue.issueNumber === 2
              ? { title: "Week 3: The Unbeaten Club Is Hunted", body: "Nate stands alone at 4–0. Nico and Jon are surging, and every lineup will face another test as the injury reports develop." }
              : issue.issueNumber === 1
                ? { title: "Week 2: The New Order Gets Tested", body: "Five clubs are perfect, four promoted managers have announced themselves, and the reigning champion already has a loss. The next issue follows every response." }
                : { title: "Week 6: Nobody Is Safe", body: "Two leaders sit at 7–3, six clubs are tied at 4–6 and the defending champion has yet to win a head-to-head game. The uprising has turned into a race." });

  return <main id="main-content" className={`paper ${issue.issueNumber === 12 ? "gta-issue" : ""} ${issue.issueNumber === 13 ? "sopranos-issue" : ""}`}>
    <IssueHeader issue={issue}/>
    {isLegacyEdition(issue) && <PlayoffCountdown />}
    {hasSeparateLeaguePages(issue) && <LeagueNavigation issue={issue} active="a" />}
    <header className="front-page-head"><p>{issue.kicker}</p><h1>{issue.headline}</h1><h2>{issue.deck}</h2></header>
    <figure className={`lead-image ${issue.heroOverlay ? "has-overlay" : ""}`}>
      <Image src={issue.hero} alt={issue.heroAlt} width={issue.issueNumber === 12 ? 1000 : 1536} height={issue.issueNumber === 12 ? 1250 : 1024} priority/>
      {issue.heroOverlay && <><div className="hero-marquee">{issue.heroOverlay.eyebrow}</div><div className="hero-score"><strong>{issue.heroOverlay.score}</strong><b>{issue.heroOverlay.subline}</b></div></>}
      <figcaption>{issue.caption}</figcaption>
    </figure>
    <div className="front-grid"><article className="lead-copy"><p className="byline">By The Chronicle Sports Desk</p>{issue.lead.map((p, i) => <p className={i === 0 ? "dropcap" : ""} key={p}>{p}</p>)}<blockquote>“{issue.quote}”<cite>— {issue.quoteBy}</cite></blockquote></article><aside className="briefs"><h2>{issue.issueNumber === 12 ? "Police Scanner" : issue.issueNumber === 13 ? "The Family Ledger" : "News Briefs"}</h2>{issue.briefs.map((brief) => <article key={brief.headline}><h3>{brief.headline}</h3><p>{brief.body}</p></article>)}</aside></div>
    {issue.issueNumber !== 13 && <><PlayoffRace issue={issue}/>{!hasSeparateLeaguePages(issue) && <BLeagueRace issue={issue}/>}</>}
    {issue.issueNumber === 13 ? <>
      <PlayoffRace issue={issue}/>
      <Scoreboard issue={issue}/>
      <section className="story-section section-block"><div className="section-title"><span>Every Game, Examined</span><h2>Complete Matchup Autopsies</h2></div><div className="story-grid">{issue.stories.map((story) => <article key={story.headline}><span>{story.section}</span><h3>{story.headline}</h3><p>{story.body}</p></article>)}</div></section>
      {issue.awards.length > 0 && <WeeklyAwards issue={issue}/>}<StandingsTable issue={issue}/><NoMedian issue={issue}/><BumpChart issue={issue}/>
      <BLeagueRace issue={issue}/><BLeague issue={issue}/>
    </> : <>
    {issue.issueNumber === 12 && <PhotoFeature issue={issue}/>} 
    <Spotlight issue={issue}/><LuckFile issue={issue}/><Scoreboard issue={issue}/>
    <section className="story-section section-block"><div className="section-title"><span>Every Game, Examined</span><h2>{issue.issueNumber === 12 ? "Mission Reports" : "Complete Matchup Autopsies"}</h2></div><div className="story-grid">{issue.stories.map((story) => <article key={story.headline}><span>{story.section}</span><h3>{story.headline}</h3><p>{story.body}</p></article>)}</div></section>
    <CommissionerReview issue={issue}/><PerformanceDesk issue={issue}/><ManagerEfficiency issue={issue}/><PositionLeaders issue={issue}/>{issue.awards.length > 0 && <WeeklyAwards issue={issue}/>}<BumpChart issue={issue}/><div className="analysis-grid"><StandingsTable issue={issue}/><PowerRankings issue={issue}/></div><PlayoffBracket issue={issue}/>{issue.issueNumber === 12 && <section className="embedded-roadmap section-block"><PlayoffRoadmap embedded/></section>}<TrafficJam issue={issue}/><PanicMeter issue={issue}/><NoMedian issue={issue}/>{issue.issueNumber !== 12 && <PhotoFeature issue={issue}/>}<NewsDesk issue={issue}/><NFLFeature issue={issue}/><InjuryReport issue={issue}/>{!hasSeparateLeaguePages(issue) && <BLeague issue={issue}/>}<StockMarket issue={issue}/>{issue.history.length > 0 && <HistoryLedger issue={issue}/>}
    </>}
    {issue.nextWeekTeaser && <section className="week-teaser section-block"><span>{issue.nextWeekTeaser.kicker}</span><h2>{issue.nextWeekTeaser.headline}</h2><p>{issue.nextWeekTeaser.body}</p></section>}
    <section className="next-week"><span>Next Mission · Coming Sunday</span><h2>{upcoming.title}</h2><p>{upcoming.body}</p>{upcoming.matchups && <div className="next-matchups">{upcoming.matchups.map((game) => <article key={`${game.away}-${game.home}`}><strong>{game.away}</strong><b>vs.</b><strong>{game.home}</strong>{game.note && <small>{game.note}</small>}</article>)}</div>}</section>
    <nav className="issue-nav" aria-label="Issue navigation">{issues[issues.findIndex((entry) => entry.slug === issue.slug) + 1] ? <Link href={`/issues/${issues[issues.findIndex((entry) => entry.slug === issue.slug) + 1].slug}`}>← Previous issue</Link> : <span>← Previous issue</span>}<Link href="/archive">View the archive</Link>{issues[issues.findIndex((entry) => entry.slug === issue.slug) - 1] ? <Link href={`/issues/${issues[issues.findIndex((entry) => entry.slug === issue.slug) - 1].slug}`}>Next issue →</Link> : <span>Next issue →</span>}</nav>
  </main>;
}
