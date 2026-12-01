import type { BStanding, Result, Standing } from "./issues";

// Verified from the Sleeper screenshots supplied for the Week 12 edition.
export const week12Median = "142.52";

export const week12Results: Result[] = [
  { away:"Taylor Park Boys", awayScore:180.15, home:"Brown Rice", homeScore:156.90, note:"Stefan ends Dave Jr.’s eight-game winning streak" },
  { away:"Gibbs Me Her Kittle", awayScore:164.20, home:"Let’s Cut to the Chase", homeScore:121.95, note:"Nate wins his sixth consecutive scoring decision" },
  { away:"Drake It Till You Make It", awayScore:149.15, home:"Cooking up Collusion", homeScore:99.25, note:"Dave Sr. takes the matchup and the median" },
  { away:"RI Lion’s", awayScore:194.65, home:"Achanesaw Massacre", homeScore:135.90, note:"Nico posts the Week 12 league high" },
  { away:"Show Me Your Tet", awayScore:177.60, home:"The Price is Right", homeScore:89.40, note:"Derric rolls to a 2–0 week" },
  { away:"Colonel Corn", awayScore:116.95, home:"Team PatSmear", homeScore:84.70, note:"Johnny No wins below the median" },
];

export const week12Standings: Standing[] = [
  { rank:1, team:"Taylor Park Boys", record:"16–8", points:1776.45, pointsAgainst:1607.50, playoffStatus:"clinched" },
  { rank:2, team:"Brown Rice", record:"16–8", points:1698.25, pointsAgainst:1501.00, playoffStatus:"clinched" },
  { rank:3, team:"Gibbs Me Her Kittle", record:"13–11", points:1676.50, pointsAgainst:1578.95 },
  { rank:4, team:"Drake It Till You Make It", record:"13–11", points:1595.30, pointsAgainst:1567.55 },
  { rank:5, team:"Cooking up Collusion", record:"13–11", points:1579.75, pointsAgainst:1629.10 },
  { rank:6, team:"Show Me Your Tet", record:"12–12", points:1670.55, pointsAgainst:1613.85 },
  { rank:7, team:"RI Lion’s", record:"12–12", points:1646.40, pointsAgainst:1576.25 },
  { rank:8, team:"Team PatSmear", record:"11–13", points:1536.99, pointsAgainst:1679.60 },
  { rank:9, team:"Achanesaw Massacre", record:"10–14", points:1608.30, pointsAgainst:1731.80 },
  { rank:10, team:"Colonel Corn", record:"10–14", points:1552.05, pointsAgainst:1589.25 },
  { rank:11, team:"Let’s Cut to the Chase", record:"9–15", points:1529.05, pointsAgainst:1643.90 },
  { rank:12, team:"The Price is Right", record:"9–15", points:1430.25, pointsAgainst:1581.10 },
];

export const week12Bracket = {
  title:"The Current Getaway Map",
  deck:"If the season stopped today, these four opening-round collisions would determine who survives the first stage of the championship heist.",
  roundOne:[
    { highSeed:1, highTeam:"Taylor Park Boys", lowSeed:8, lowTeam:"Team PatSmear" },
    { highSeed:4, highTeam:"Drake It Till You Make It", lowSeed:5, lowTeam:"Cooking up Collusion" },
    { highSeed:3, highTeam:"Gibbs Me Her Kittle", lowSeed:6, lowTeam:"Show Me Your Tet" },
    { highSeed:2, highTeam:"Brown Rice", lowSeed:7, lowTeam:"RI Lion’s" },
  ],
  note:"Round 2 re-seeds after Week 15. The highest surviving seed draws the lowest surviving seed.",
};

export const week12BMedian = "120.00";
export const week12BResults: Result[] = [
  { away:"Loose Endz", awayScore:128.00, home:"Team Nickcic4", homeScore:95.55 },
  { away:"hole punchers", awayScore:109.95, home:"Team Spage3", homeScore:64.45 },
  { away:"Air Williams", awayScore:193.45, home:"Forced to be Commish", homeScore:120.60, note:"B League high score" },
  { away:"A Ladd from London Town", awayScore:162.90, home:"Chronic Micropenix", homeScore:105.95 },
  { away:"Unnecessary Clarkness", awayScore:127.65, home:"Team stefanb1268", homeScore:90.75 },
  { away:"Never Gonna Gibbs You Up", awayScore:178.70, home:"Stairway to Evans", homeScore:119.40 },
];

export const week12BStandings: BStanding[] = [
  { rank:1, team:"Never Gonna Gibbs You Up", manager:"Chouinsanity", record:"18–6", points:1779.20, pointsAgainst:1578.20, movement:"▲ 1 · Clinched" },
  { rank:2, team:"hole punchers", manager:"MikeB1212", record:"18–6", points:1635.35, pointsAgainst:1458.70, movement:"▼ 1 · Clinched" },
  { rank:3, team:"Air Williams", manager:"qkongjeli2423", record:"17–7", points:1697.10, pointsAgainst:1693.85, movement:"▲ 2 · Clinched" },
  { rank:4, team:"Stairway to Evans", manager:"dillneum", record:"15–9", points:1773.70, pointsAgainst:1581.30, movement:"▼ 1 · Clinched" },
  { rank:5, team:"Team Nickcic4", manager:"Nickcic4", record:"15–9", points:1612.80, pointsAgainst:1465.80, movement:"▼ 1 · Clinched" },
  { rank:6, team:"Unnecessary Clarkness", manager:"mclark5561", record:"13–11", points:1572.15, pointsAgainst:1526.70, movement:"—" },
  { rank:7, team:"A Ladd from London Town", manager:"phubbell1", record:"13–11", points:1521.85, pointsAgainst:1356.50, movement:"—" },
  { rank:8, team:"Chronic Micropenix", manager:"mskinner4", record:"10–14", points:1517.40, pointsAgainst:1480.65, movement:"—" },
  { rank:9, team:"Loose Endz", manager:"PGotham", record:"10–14", points:1426.50, pointsAgainst:1380.25, movement:"—" },
  { rank:10, team:"Forced to be Commish", manager:"jhubbell", record:"8–16", points:1579.40, pointsAgainst:1821.20, movement:"—" },
  { rank:11, team:"Team stefanb1268", manager:"stefanb1268", record:"4–20", points:1176.60, pointsAgainst:1653.15, movement:"Eliminated" },
  { rank:12, team:"Team Spage3", manager:"Spage3", record:"3–21", points:1226.45, pointsAgainst:1522.20, movement:"Eliminated" },
];

export const week13Preview = {
  title:"Week 13: Wanted Levels Rise",
  body:"Two regular-season weeks remain. Every median point now changes the getaway route, and four teams sit within two scoring decisions of the cut line.",
  matchups:[
    { away:"Taylor Park Boys", home:"Drake It Till You Make It", note:"No. 1 faces No. 4" },
    { away:"Brown Rice", home:"Show Me Your Tet", note:"No. 2 faces the league’s fourth-highest scorer" },
    { away:"Let’s Cut to the Chase", home:"Team PatSmear", note:"The cut-line survival game" },
    { away:"Gibbs Me Her Kittle", home:"Cooking up Collusion", note:"No. 3 against No. 5" },
    { away:"Achanesaw Massacre", home:"The Price is Right", note:"Both clubs need a clean escape" },
    { away:"RI Lion’s", home:"Colonel Corn", note:"Nico carries a six-decision streak" },
  ],
};
