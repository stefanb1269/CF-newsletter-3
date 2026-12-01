"use client";

import { useMemo, useState } from "react";

type Team = { rank:number; name:string; manager:string; wins:number; losses:number; points:number; clinched?:boolean };
type WeekNumber = 13 | 14;
type Matchup = { id:string; week:WeekNumber; away:string; home:string };
type SimTeam = Team & { finalWins:number; finalLosses:number; seed:number };

const PLAYOFF_SPOTS = 8;
const teams: Team[] = [
  { rank:1,name:"Taylor Park Boys",manager:"Stefan",wins:16,losses:8,points:1776.45,clinched:true },
  { rank:2,name:"Brown Rice",manager:"Dave Jr.",wins:16,losses:8,points:1698.25,clinched:true },
  { rank:3,name:"Gibbs Me Her Kittle",manager:"Nate",wins:13,losses:11,points:1676.50 },
  { rank:4,name:"Drake It Till You Make It",manager:"Dave Sr.",wins:13,losses:11,points:1595.30 },
  { rank:5,name:"Cooking up Collusion",manager:"Darren",wins:13,losses:11,points:1579.75 },
  { rank:6,name:"Show Me Your Tet",manager:"Derric",wins:12,losses:12,points:1670.55 },
  { rank:7,name:"RI Lion’s",manager:"Nico",wins:12,losses:12,points:1646.40 },
  { rank:8,name:"Team PatSmear",manager:"Pat",wins:11,losses:13,points:1536.99 },
  { rank:9,name:"Achanesaw Massacre",manager:"Jake",wins:10,losses:14,points:1608.30 },
  { rank:10,name:"Colonel Corn",manager:"Johnny No",wins:10,losses:14,points:1552.05 },
  { rank:11,name:"Let’s Cut to the Chase",manager:"Jon",wins:9,losses:15,points:1529.05 },
  { rank:12,name:"The Price is Right",manager:"Anthony",wins:9,losses:15,points:1430.25 },
];

const matchups: Matchup[] = [
  { id:"13-taylor-drake",week:13,away:"Taylor Park Boys",home:"Drake It Till You Make It" },
  { id:"13-brown-tet",week:13,away:"Brown Rice",home:"Show Me Your Tet" },
  { id:"13-jon-pat",week:13,away:"Let’s Cut to the Chase",home:"Team PatSmear" },
  { id:"13-nate-darren",week:13,away:"Gibbs Me Her Kittle",home:"Cooking up Collusion" },
  { id:"13-jake-anthony",week:13,away:"Achanesaw Massacre",home:"The Price is Right" },
  { id:"13-nico-johnny",week:13,away:"RI Lion’s",home:"Colonel Corn" },
  { id:"14-taylor-nate",week:14,away:"Taylor Park Boys",home:"Gibbs Me Her Kittle" },
  { id:"14-brown-drake",week:14,away:"Brown Rice",home:"Drake It Till You Make It" },
  { id:"14-jon-nico",week:14,away:"Let’s Cut to the Chase",home:"RI Lion’s" },
  { id:"14-darren-pat",week:14,away:"Cooking up Collusion",home:"Team PatSmear" },
  { id:"14-jake-derric",week:14,away:"Achanesaw Massacre",home:"Show Me Your Tet" },
  { id:"14-anthony-johnny",week:14,away:"The Price is Right",home:"Colonel Corn" },
];

const initialWinners = Object.fromEntries(matchups.map((game) => {
  const away = teams.find((team) => team.name === game.away)!;
  const home = teams.find((team) => team.name === game.home)!;
  return [game.id, away.rank < home.rank ? away.name : home.name];
})) as Record<string,string>;

const initialMedian = Object.fromEntries([13,14].flatMap((week) => teams.map((team) => [`${week}-${team.name}`,team.rank <= 6]))) as Record<string,boolean>;

function simulate(winners:Record<string,string>,median:Record<string,boolean>):SimTeam[] {
  const ledger = new Map(teams.map((team) => [team.name,{...team,finalWins:team.wins,finalLosses:team.losses}]));
  matchups.forEach((game) => {
    const winner = winners[game.id];
    const loser = winner === game.away ? game.home : game.away;
    ledger.get(winner)!.finalWins += 1;
    ledger.get(loser)!.finalLosses += 1;
  });
  ([13,14] as WeekNumber[]).forEach((week) => teams.forEach((team) => {
    if (median[`${week}-${team.name}`]) ledger.get(team.name)!.finalWins += 1;
    else ledger.get(team.name)!.finalLosses += 1;
  }));
  return [...ledger.values()].sort((a,b) => b.finalWins-a.finalWins || b.points-a.points).map((team,index) => ({...team,seed:index+1}));
}

function opponentFor(team:string,week:WeekNumber) {
  const game = matchups.find((entry) => entry.week === week && (entry.away === team || entry.home === team));
  return game ? (game.away === team ? game.home : game.away) : "TBD";
}

export function PlayoffRoadmap() {
  const [teamName,setTeamName] = useState(teams[7].name);
  const [winners,setWinners] = useState(initialWinners);
  const [median,setMedian] = useState(initialMedian);
  const selected = teams.find((team) => team.name === teamName) ?? teams[0];
  const table = useMemo(() => simulate(winners,median),[winners,median]);
  const selectedProjection = table.find((team) => team.name === teamName)!;

  const routes = Array.from({length:16},(_,mask) => ({
    h13:Boolean(mask&8),m13:Boolean(mask&4),h14:Boolean(mask&2),m14:Boolean(mask&1),
  })).map((route) => {
    const nextWinners = {...winners};
    const nextMedian = {...median};
    ([13,14] as WeekNumber[]).forEach((week) => {
      const game = matchups.find((entry) => entry.week === week && (entry.away === teamName || entry.home === teamName))!;
      const h2hWin = week === 13 ? route.h13 : route.h14;
      nextWinners[game.id] = h2hWin ? teamName : (game.away === teamName ? game.home : game.away);
      nextMedian[`${week}-${teamName}`] = week === 13 ? route.m13 : route.m14;
    });
    const projected = simulate(nextWinners,nextMedian);
    const row = projected.find((team) => team.name === teamName)!;
    const ninth = projected[8];
    const inField = row.seed <= PLAYOFF_SPOTS;
    const tiebreak = row.finalWins === ninth.finalWins;
    const decisions = Number(route.h13)+Number(route.m13)+Number(route.h14)+Number(route.m14);
    return {...route,row,inField,tiebreak,decisions};
  }).sort((a,b) => Number(b.inField)-Number(a.inField) || a.decisions-b.decisions || a.row.seed-b.row.seed);

  const qualifyingRoutes = routes.filter((route) => route.inField).length;
  const currentCutoff = table[7];
  const currentNinth = table[8];
  const currentStatus = selected.clinched ? "CLINCHED" : selectedProjection.seed <= 8 ? "IN THE FIELD" : "OUTSIDE LOOKING IN";

  const setPreset = (preset:"chalk"|"chaos"|"reset") => {
    if (preset === "reset" || preset === "chalk") { setWinners(initialWinners); setMedian(initialMedian); return; }
    setWinners(Object.fromEntries(matchups.map((game,index) => [game.id,index%2 ? game.away : game.home])));
    setMedian(Object.fromEntries([13,14].flatMap((week) => teams.map((team,index) => [`${week}-${team.name}`,(index+week)%2===0]))));
  };

  return <main id="main-content" className="roadmap-page">
    <header className="roadmap-hero"><span>Chestnut Farms · Weeks 13–14 · Interactive Scenario Engine</span><h1>The Final Getaway</h1><p>Pick any manager, decide every remaining head-to-head game and set every median result. The bracket, cut line and all sixteen routes for the selected team update instantly.</p><div className="roadmap-rule"><strong>Eight spots. Four decisions each.</strong><span>Points for breaks record ties</span></div></header>

    <section className="roadmap-console" aria-label="Interactive playoff scenario builder">
      <label className="roadmap-select team-select"><span>Whose getaway are we planning?</span><select value={teamName} onChange={(event) => setTeamName(event.target.value)}>{teams.map((team) => <option key={team.name} value={team.name}>{team.rank}. {team.name} — {team.manager}</option>)}</select></label>
      <div className="roadmap-presets"><button type="button" onClick={() => setPreset("chalk")}>Higher seeds win</button><button type="button" onClick={() => setPreset("chaos")}>Load chaos</button><button type="button" onClick={() => setPreset("reset")}>Reset board</button></div>
    </section>

    <section className={`roadmap-result ${selected.clinched ? "is-clinched" : selectedProjection.seed <= 8 ? "is-bubble" : "is-eliminated"}`} aria-live="polite">
      <div className="roadmap-teamline"><span>Current: {selected.wins}–{selected.losses} · No. {selected.rank}</span><h2>{selected.name}</h2><p>{selected.manager} · {selected.points.toFixed(2)} current PF</p></div>
      <div className="roadmap-outcome"><span>Live scenario</span><strong>{selectedProjection.finalWins}–{selectedProjection.finalLosses}</strong><b>#{selectedProjection.seed} · {currentStatus}</b></div>
      <div className="roadmap-seeds"><article><span>Week 13</span><strong>vs. {opponentFor(teamName,13)}</strong></article><article><span>Week 14</span><strong>vs. {opponentFor(teamName,14)}</strong></article></div>
      <p className="roadmap-verdict">{selected.clinched ? "The winners-bracket ticket is already secured. These controls determine only the seed and opening-round opponent." : `${qualifyingRoutes} of this team’s 16 possible personal result combinations currently finish inside the top eight, holding every other result on this board constant.`}</p>
    </section>

    <section className="roadmap-schedule" aria-labelledby="scenario-board-title">
      <div className="section-title compact"><span>Every Dependency</span><h2 id="scenario-board-title">Choose the Matchup Winners</h2></div>
      {([13,14] as WeekNumber[]).map((week) => <div className="roadmap-week" key={week}><h3>Week {week}</h3><div className="roadmap-game-grid">{matchups.filter((game) => game.week === week).map((game) => <article key={game.id} className={(game.away===teamName||game.home===teamName)?"selected-game":""}><span>Head-to-head winner</span><div><button type="button" aria-pressed={winners[game.id]===game.away} onClick={() => setWinners((current) => ({...current,[game.id]:game.away}))}>{game.away}</button><b>vs.</b><button type="button" aria-pressed={winners[game.id]===game.home} onClick={() => setWinners((current) => ({...current,[game.id]:game.home}))}>{game.home}</button></div></article>)}</div>
        <div className="median-board"><h4>Median decisions</h4>{teams.map((team) => <button type="button" key={`${week}-${team.name}`} aria-pressed={median[`${week}-${team.name}`]} className={team.name===teamName?"selected-team":""} onClick={() => setMedian((current) => ({...current,[`${week}-${team.name}`]:!current[`${week}-${team.name}`]}))}><span>{team.name}</span><b>{median[`${week}-${team.name}`]?"ABOVE · WIN":"BELOW · LOSS"}</b></button>)}</div>
      </div>)}
    </section>

    <section className="route-matrix" aria-labelledby="route-title"><div className="section-title compact"><span>Personal Outcomes</span><h2 id="route-title">All 16 Routes for {selected.manager}</h2></div><p className="section-intro">Each card changes only {selected.name}’s four remaining decisions. All other matchup and median choices stay exactly as set above. “Tiebreak” means final points can still move the club across the cut line.</p><div className="route-grid">{routes.map((route,index) => <article key={`${route.h13}-${route.m13}-${route.h14}-${route.m14}-${index}`} className={route.inField?"route-in":"route-out"}><header><strong>#{route.row.seed}</strong><span>{route.inField?(route.tiebreak?"TIEBREAK ROUTE":"PLAYOFF ROUTE"):"OUT"}</span><b>{route.row.finalWins}–{route.row.finalLosses}</b></header><div><p><strong>W13:</strong> {route.h13?"H2H win":"H2H loss"} · {route.m13?"Median win":"Median loss"}</p><p><strong>W14:</strong> {route.h14?"H2H win":"H2H loss"} · {route.m14?"Median win":"Median loss"}</p></div></article>)}</div></section>

    <section className="roadmap-table" aria-labelledby="race-table-title"><div><span>Live projected finish</span><h2 id="race-table-title">The Cut Line</h2><p>Current points are used as the provisional tiebreak. Future points can reorder clubs with the same final record.</p></div><div className="table-wrap"><table><thead><tr><th>Seed</th><th>Club</th><th>Projected</th><th>Current PF</th><th>Status</th></tr></thead><tbody>{table.map((team) => <tr key={team.name} className={`${team.seed===8?"cut-line":""} ${team.name===teamName?"selected-row":""}`}><td>{team.seed}</td><th>{team.name}<small>{team.manager}</small></th><td>{team.finalWins}–{team.finalLosses}</td><td>{team.points.toFixed(2)}</td><td>{team.clinched?"✓ Clinched":team.seed<=8?"In field":"Chasing"}</td></tr>)}</tbody></table></div></section>
    <aside className="roadmap-disclaimer"><strong>The live pressure point</strong><p>No. 8 {currentCutoff.name} currently finishes {currentCutoff.finalWins}–{currentCutoff.finalLosses}. No. 9 {currentNinth.name} finishes {currentNinth.finalWins}–{currentNinth.finalLosses}. If those win totals match, points for becomes the getaway driver.</p></aside>
  </main>;
}
