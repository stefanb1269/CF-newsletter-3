"use client";

import { useMemo, useState } from "react";

type Team = { rank:number; name:string; short:string; manager:string; wins:number; losses:number; points:number; clinched?:boolean };
type WeekNumber = 13 | 14;
type Matchup = { id:string; week:WeekNumber; away:string; home:string };
type SimTeam = Team & { finalWins:number; finalLosses:number; seed:number };
type View = "bracket" | "standings";

const PLAYOFF_SPOTS = 8;
const teams: Team[] = [
  { rank:1,name:"Taylor Park Boys",short:"TPB",manager:"Stefan",wins:16,losses:8,points:1776.45,clinched:true },
  { rank:2,name:"Brown Rice",short:"BR",manager:"Dave Jr.",wins:16,losses:8,points:1698.25,clinched:true },
  { rank:3,name:"Gibbs Me Her Kittle",short:"GMHK",manager:"Nate",wins:13,losses:11,points:1676.50 },
  { rank:4,name:"Drake It Till You Make It",short:"DIT",manager:"Dave Sr.",wins:13,losses:11,points:1595.30 },
  { rank:5,name:"Cooking up Collusion",short:"CUC",manager:"Darren",wins:13,losses:11,points:1579.75 },
  { rank:6,name:"Show Me Your Tet",short:"TET",manager:"Derric",wins:12,losses:12,points:1670.55 },
  { rank:7,name:"RI Lion’s",short:"RIL",manager:"Nico",wins:12,losses:12,points:1646.40 },
  { rank:8,name:"Team PatSmear",short:"PAT",manager:"Pat",wins:11,losses:13,points:1536.99 },
  { rank:9,name:"Achanesaw Massacre",short:"ACH",manager:"Jake",wins:10,losses:14,points:1608.30 },
  { rank:10,name:"Colonel Corn",short:"CORN",manager:"Johnny No",wins:10,losses:14,points:1552.05 },
  { rank:11,name:"Let’s Cut to the Chase",short:"CHASE",manager:"Jon",wins:9,losses:15,points:1529.05 },
  { rank:12,name:"The Price is Right",short:"PRICE",manager:"Anthony",wins:9,losses:15,points:1430.25 },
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

const initialMedian = Object.fromEntries(([13,14] as WeekNumber[]).flatMap((week) => teams.map((team) => [`${week}-${team.name}`,team.rank <= 6]))) as Record<string,boolean>;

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

function personalRoutes(teamName:string,winners:Record<string,string>,median:Record<string,boolean>) {
  return Array.from({length:16},(_,mask) => ({h13:Boolean(mask&8),m13:Boolean(mask&4),h14:Boolean(mask&2),m14:Boolean(mask&1)})).map((route) => {
    const nextWinners = {...winners};
    const nextMedian = {...median};
    ([13,14] as WeekNumber[]).forEach((week) => {
      const game = matchups.find((entry) => entry.week === week && (entry.away === teamName || entry.home === teamName))!;
      const winsHeadToHead = week === 13 ? route.h13 : route.h14;
      nextWinners[game.id] = winsHeadToHead ? teamName : (game.away === teamName ? game.home : game.away);
      nextMedian[`${week}-${teamName}`] = week === 13 ? route.m13 : route.m14;
    });
    const row = simulate(nextWinners,nextMedian).find((team) => team.name === teamName)!;
    return {...route,row,inField:row.seed <= PLAYOFF_SPOTS};
  });
}

function gameFor(teamName:string,week:WeekNumber) {
  return matchups.find((game) => game.week === week && (game.away === teamName || game.home === teamName))!;
}

function TeamBadge({team}:{team:Team}) { return <span className="predictor-badge" aria-hidden="true">{team.short}</span>; }

function BracketSlot({team}:{team?:SimTeam}) {
  return <div className="bracket-slot">{team ? <><b>{team.seed}</b><TeamBadge team={team}/><span><strong>{team.name}</strong><small>{team.finalWins}–{team.finalLosses}</small></span></> : <span className="bracket-tbd">TBD</span>}</div>;
}

export function PlayoffRoadmap({embedded=false}:{embedded?:boolean}) {
  const [focusTeam,setFocusTeam] = useState("Team PatSmear");
  const [view,setView] = useState<View>("standings");
  const [winners,setWinners] = useState(initialWinners);
  const [median,setMedian] = useState(initialMedian);
  const table = useMemo(() => simulate(winners,median),[winners,median]);
  const focus = table.find((team) => team.name === focusTeam)!;
  const routes = useMemo(() => personalRoutes(focusTeam,winners,median),[focusTeam,winners,median]);
  const qualifyingRoutes = routes.filter((route) => route.inField).length;
  const field = table.slice(0,8);
  const hunt = table.slice(8);
  const focusedGames = ([13,14] as WeekNumber[]).map((week) => gameFor(focusTeam,week));
  const medianWins = (week:WeekNumber) => teams.filter((team) => median[`${week}-${team.name}`]).length;
  const toggleMedian = (week:WeekNumber,teamName:string) => setMedian((current) => {
    const key = `${week}-${teamName}`;
    if (current[key]) return {...current,[key]:false};
    const selected = teams.filter((team) => current[`${week}-${team.name}`]).length;
    return selected >= 6 ? current : {...current,[key]:true};
  });
  const reset = () => { setWinners(initialWinners); setMedian(initialMedian); };

  return <div className={embedded ? "predictor-page is-embedded" : "predictor-page"}>
    <header className="predictor-hero">
      <div><span>Chestnut Farms Playoff Machine</span><h1>The Final Getaway</h1><p>Pick every winner. Set every median result. Watch the eight-team field, seed line and each manager’s escape route change instantly.</p></div>
      <div className="wanted-level" aria-label="Six star wanted level"><div><b>★</b><b>★</b><b>★</b><b>★</b><b>★</b><b>★</b></div><span>Wanted: Eight playoff spots</span></div>
    </header>

    <section className="predictor-toolbar" aria-label="Playoff simulator controls">
      <label><span>Follow your team</span><select value={focusTeam} onChange={(event) => setFocusTeam(event.target.value)}>{teams.map((team) => <option key={team.name} value={team.name}>{team.manager} · {team.name}</option>)}</select></label>
      <div className="predictor-view-tabs" aria-label="Playoff view"><button type="button" aria-pressed={view==="bracket"} onClick={() => setView("bracket")}>Bracket</button><button type="button" aria-pressed={view==="standings"} onClick={() => setView("standings")}>Standings</button></div>
      <div className="predictor-actions"><button type="button" onClick={reset}>Load chalk</button><button type="button" onClick={reset}>Reset</button></div>
    </section>

    <section className="predictor-workspace">
      <div className="predictor-schedules">
        <p className="predictor-instruction">Pick every head-to-head winner and up to six median winners in each week. Both weeks update the playoff picture instantly.</p>
        <div className="predictor-week-columns">{([13,14] as WeekNumber[]).map((week) => {
          const selectedMedians = medianWins(week);
          return <section className="predictor-schedule" key={week}>
            <header><div><span>Pick your winners</span><h2>Week {week}</h2></div><b>{selectedMedians}/6 median W</b></header>
            <div className="predictor-game-list">{matchups.filter((game) => game.week===week).map((game) => {
              const away = teams.find((team) => team.name===game.away)!;
              const home = teams.find((team) => team.name===game.home)!;
              return <article className={(away.name===focusTeam||home.name===focusTeam)?"is-focus-game":""} key={game.id}>
                {[away,home].map((team,index) => {
                  const hasMedianWin = median[`${week}-${team.name}`];
                  const medianAtCapacity = !hasMedianWin && selectedMedians >= 6;
                  return <div className="predictor-team-pick" key={team.name}>
                    <button type="button" className="predictor-winner-pick" aria-pressed={winners[game.id]===team.name} onClick={() => setWinners((current) => ({...current,[game.id]:team.name}))}>
                      <TeamBadge team={team}/><span><strong>{team.name}</strong><small>{team.wins}–{team.losses} · {team.manager}</small></span><b>{winners[game.id]===team.name?"WIN":"PICK"}</b>
                    </button>
                    <button type="button" className="median-pill" aria-pressed={hasMedianWin} disabled={medianAtCapacity} title={medianAtCapacity?"Six median winners already selected. Remove one before adding another.":undefined} onClick={() => toggleMedian(week,team.name)}>{hasMedianWin?"Median W":"Median L"}</button>
                    {index===0 && <em>VS</em>}
                  </div>;
                })}
              </article>;
            })}</div>
          </section>;
        })}</div>
      </div>

      <div className="predictor-landscape" aria-live="polite">
        <header><div><span>Live playoff picture</span><h2>If the picks held</h2></div><b>Top 8 qualify</b></header>
        {view === "bracket" ? <div className="live-bracket">
          <div className="bracket-column"><h3>Quarterfinals</h3><article><BracketSlot team={field[0]}/><BracketSlot team={field[7]}/></article><article><BracketSlot team={field[3]}/><BracketSlot team={field[4]}/></article></div>
          <div className="bracket-column bracket-middle"><h3>Semifinals</h3><article><BracketSlot/><BracketSlot/></article><article><BracketSlot/><BracketSlot/></article></div>
          <div className="bracket-column bracket-final-column"><h3>Championship</h3><article><BracketSlot/><BracketSlot/></article><div className="trophy-lockup"><b>VI</b><span>Chestnut Farms<br/>Championship</span></div></div>
          <div className="bracket-column"><h3>Quarterfinals</h3><article><BracketSlot team={field[1]}/><BracketSlot team={field[6]}/></article><article><BracketSlot team={field[2]}/><BracketSlot team={field[5]}/></article></div>
        </div> : <div className="predictor-standings"><div className="standings-head"><span>Seed</span><span>Club</span><span>Projected</span><span>PF</span></div>{table.map((team) => <button type="button" key={team.name} className={`${team.seed===8?"is-cutline":""} ${team.name===focusTeam?"is-selected":""}`} onClick={() => setFocusTeam(team.name)}><b>{team.seed}</b><TeamBadge team={team}/><span><strong>{team.name}</strong><small>{team.manager}</small></span><em>{team.finalWins}–{team.finalLosses}</em><i>{team.points.toFixed(2)}</i></button>)}</div>}
        <div className="predictor-field-strip">{table.map((team) => <button type="button" key={team.name} className={`${team.name===focusTeam?"is-selected":""} ${team.seed===8?"is-cutline":""}`} onClick={() => setFocusTeam(team.name)}><b>{team.seed}</b><span>{team.short}</span><small>{team.finalWins}–{team.finalLosses}</small></button>)}</div>
      </div>

      <aside className="predictor-focus-panel">
        <header><span>Follow your team</span><TeamBadge team={focus}/><h2>{focus.name}</h2><p>{focus.manager} · Current No. {teams.find((team) => team.name===focusTeam)!.rank}</p></header>
        <div className={`focus-status ${focus.seed<=8?"is-in":"is-out"}`}><span>Live scenario</span><strong>#{focus.seed}</strong><b>{focus.finalWins}–{focus.finalLosses}</b><em>{focus.clinched?"CLINCHED":focus.seed<=8?"IN THE FIELD":"OUTSIDE LOOKING IN"}</em></div>
        <div className="route-meter"><span><b>{qualifyingRoutes}</b> of 16 personal routes qualify</span><i><b style={{width:`${qualifyingRoutes/16*100}%`}}/></i></div>
        <div className="focus-schedule"><h3>Remaining missions</h3>{focusedGames.map((game) => {
          const week = game.week;
          const opponent = game.away===focusTeam?game.home:game.away;
          const h2hWin = winners[game.id]===focusTeam;
          const medianWin = median[`${week}-${focusTeam}`];
          return <article key={game.id}><span>Week {week}</span><strong>vs. {opponent}</strong><div><b className={h2hWin?"win":"loss"}>H2H {h2hWin?"W":"L"}</b><b className={medianWin?"win":"loss"}>Median {medianWin?"W":"L"}</b></div></article>;
        })}</div>
        <div className="bubble-watch"><h3>Bubble watch</h3>{hunt.map((team) => <button type="button" key={team.name} onClick={() => setFocusTeam(team.name)}><b>{team.seed}</b><span>{team.name}</span><small>{team.finalWins}–{team.finalLosses}</small></button>)}</div>
      </aside>
    </section>

    <footer className="predictor-note"><strong>How it works</strong><p>Every week awards two scoring decisions: one for the matchup and one for the league median. Final record sets the order; current points for is the provisional tiebreak when records match. Future scoring can still change tied seeds.</p></footer>
  </div>;
}
