import type { Issue } from "./issues";
import {
  week12BMedian,
  week12BResults,
  week12BStandings,
  week12Bracket,
  week12Median,
  week12Results,
  week12Standings,
  week13Preview,
} from "./week12-source";

export const week12Issue: Issue = {
  slug: "2026-week-12",
  issueNumber: 12,
  season: 2026,
  week: "Week XII",
  date: "December 1, 2026",
  median: week12Median,
  kicker: "Year XVI · Week XII · Six-Star Wanted Level · Median 142.52",
  headline: "Grand Theft: First Place",
  deck: "Stefan ends the rice dynasty, retakes No. 1 and leaves Dave Jr. beside a smoking getaway car as the playoff chase enters its final two missions.",
  hero: "/issues/2026-week-12/grand-theft-first-place.webp",
  heroAlt: "Grand Theft Auto inspired fantasy football cover with Stefan and Jonathan Taylor speeding away while Dave Jr. and Bucky Irving stand beside a smoking car",
  caption: "Eight victims crossed out, six stars overhead and first place back in Taylor Park: Week XII turned the title race into a citywide pursuit.",
  lead: [
    "The eight-game run ended at full speed. Taylor Park Boys beat Brown Rice 180.15–156.90 in the battle of No. 1 against No. 2, cleared the median by 37.63 and reclaimed first place at 16–8. Dave Jr. still posted the fifth-highest score of the week, but Stefan assembled the second-highest legal lineup and left only seven points unused.",
    "Jonathan Taylor supplied 36.90 of those points while Stefan watched from inside Lucas Oil Stadium. The real Colts lost to Jon Naval’s Giants, but the fantasy version delivered exactly what Taylor Park needed. Caleb Williams added 36.75, Chris Olave scored 23.90 and the Jets defense posted 24.00 to make the upset feel less like a robbery than a hostile takeover.",
    "Two weeks and four scoring decisions remain. Stefan and Dave Jr. have already secured winners-bracket places; everyone else is navigating head-to-head games, median results and a points tiebreak that can change the final seed after every reception. The escape routes are open, but none of them are simple."
  ],
  quote: "First place was stolen in broad daylight. The getaway car never touched the brakes.",
  quoteBy: "The Chronicle sports desk",
  briefs: [
    { headline: "Nico owns the weekly high", body: "RI Lion’s erupted for 194.65, the best score of Week XII and 95.9% of its optimal lineup." },
    { headline: "Two six-decision streaks", body: "Nate and Nico each reached six consecutive scoring wins, tightening the race behind the two clinched leaders." },
    { headline: "Derric removes all doubt", body: "Show Me Your Tet won 177.60–89.40, the largest margin of the week and a two-win jump into sixth." },
    { headline: "The cut line is alive", body: "Pat holds eighth at 11–13, but Jake and Johnny sit one scoring decision back with four decisions still available." }
  ],
  spotlight: {
    kicker: "Six-Star Menaces",
    headline: "Nate and Nico Will Not Stop",
    deck: "Two managers enter Week 13 on six-decision winning streaks, and both now sit inside the current playoff field.",
    body: [
      "Nate’s trip through Indianapolis ended with a first meeting with Jon Naval and a 164.20–121.95 fantasy win. Jahmyr Gibbs scored 56.20, Chris Rodriguez added 21.80 and Washington’s defense posted 24.00, more than enough to survive Patrick Mahomes’ 8.90.",
      "Nico went even louder. RI Lion’s dropped 194.65 behind DeVonta Smith’s 49.00, D’Andre Swift’s 29.20, Amon-Ra St. Brown’s 25.60 and Omarion Hampton’s 23.90. The result moved Nico to 12–12 and seventh, one place behind Derric on points."
    ],
    stats: [
      { value: "6", label: "Nate’s streak" },
      { value: "6", label: "Nico’s streak" },
      { value: "56.20", label: "Jahmyr Gibbs" },
      { value: "194.65", label: "Week-high total" }
    ]
  },
  photoFeature: {
    kicker: "LiveInvader",
    headline: "The Midwest Meet-Up",
    image: "/issues/2026-week-12/indy-meetup-optimized.jpg",
    alt: "Friends and fantasy managers meeting beneath the giant horseshoe at Lucas Oil Stadium",
    caption: "Jon Naval, Nate and company meet beneath the Lucas Oil Stadium horseshoe before Colts–Giants.",
    body: "Nate made Indianapolis his Sunday pit stop after watching Michigan take a beating from Ohio State. He met Jon for the first time, watched a dramatic Colts–Giants game and then completed the fantasy sweep. Nate posted, “Got to meet the legend @JonNaval19 and kick his ass this week? What a time to be alive.” Jon replied that East Coast manners require letting a visitor win. Nate closed the thread: “We don’t do handouts there in the Midwest. We earn ours.”"
  },
  results: week12Results,
  stories: [
    { section: "Mission Report", headline: "The Eight-Game Getaway Ends", body: "Stefan beat Dave Jr. 180.15–156.90 in the week’s marquee game. Caleb Williams and Jonathan Taylor combined for 73.65, while Olave and the Jets defense added another 47.90. Dave’s Bucky Irving answered with 35.70, but even replacing George Pickens with bench receiver Malachi Fields would have produced only 173.20—still 6.95 short." },
    { section: "Mission Report", headline: "Midwest Hospitality", body: "Nate met Jon in Indianapolis and then beat him 164.20–121.95. Jon received 30.45 from Dak Prescott and 32.50 from Blake Corum, but Ja’Marr Chase and Rashee Rice combined for only 6.40. Nate’s 56.20 from Gibbs turned the real-life handshake into a fantasy drive-by." },
    { section: "Mission Report", headline: "Collusion Busted", body: "Dave Sr. beat Darren 149.15–99.25 despite Bo Nix scoring 3.15. Rhamondre Stevenson exploded for 46.00, Bijan Robinson added 30.30 and Trey McBride scored 18.70. Darren absorbed a minus-0.50 from Colston Loveland and a zero from an off-roster Tutu Atwell in a complete getaway failure." },
    { section: "Mission Report", headline: "The Lion Roars at 194", body: "Nico beat Jake 194.65–135.90 and exceeded projection by 65.56. Jake’s 26.70 from Rome Odunze and 26.00 from Zay Flowers were strong, but Chase Brown’s 4.00 and Dallas Goedert’s 1.90 could not survive six double-digit starters on Nico’s side." },
    { section: "Mission Report", headline: "Minimal Resistance", body: "Derric’s C.J. Stroud, Javonte Williams and Jaxon Smith-Njigba scored 102.10 by themselves—12.70 more than Anthony’s entire 89.40 lineup. Anthony found 32.20 from Jalen Coker and 22.00 from Minnesota’s defense, but six starters finished below nine points." },
    { section: "Mission Report", headline: "One-Man Corn Harvest", body: "Johnny No beat Pat 116.95–84.70 below the median. Chuba Hubbard scored 52.00, nearly 45% of Colonel Corn’s total. Pat’s optimal lineup reached 120.50, meaning 35.80 points were stranded while Matthew Stafford, Courtland Sutton, DJ Moore and Keon Coleman combined for 9.90 as starters." }
  ],
  performanceDesk: {
    boom: [
      { player: "Jahmyr Gibbs", points: "56.20", detail: "Three touchdowns and 252 scrimmage yards powered Nate’s sixth straight scoring win." },
      { player: "Chuba Hubbard", points: "52.00", detail: "A one-man harvest delivered Johnny No’s head-to-head victory." },
      { player: "DeVonta Smith", points: "49.00", detail: "Two touchdowns and 200 yards led Nico’s 194-point eruption." }
    ],
    bust: [
      { player: "Colston Loveland", points: "−0.50", detail: "A lost fumble supplied the cruelest starting line of the week." },
      { player: "Saquon Barkley", points: "0.70", detail: "Five carries for seven yards left Johnny’s roster leaning entirely on Hubbard." },
      { player: "Bo Nix", points: "3.15", detail: "Dave Sr. still won by nearly 50 despite the quarterback collapse." }
    ],
    bench: [
      { player: "Pittsburgh Steelers", points: "37.00", detail: "Nate left the week’s nuclear defense behind and still scored 164.20." },
      { player: "Malachi Fields", points: "28.00", detail: "Dave Jr.’s bench receiver was the swap that came closest to extending the streak." },
      { player: "J.J. McCarthy", points: "22.30", detail: "Dave Sr. benched a massive upgrade over Nix without changing the winner." }
    ]
  },
  managerEfficiency: [
    { team:"RI Lion’s", manager:"Nico", score:194.65, optimal:203.05, efficiency:95.9, verdict:"The week’s highest score still left 8.40 points available." },
    { team:"Taylor Park Boys", manager:"Stefan", score:180.15, optimal:187.15, efficiency:96.3, verdict:"The most efficient lineup of Week XII reclaimed first place." },
    { team:"Show Me Your Tet", manager:"Derric", score:177.60, optimal:195.30, efficiency:90.9, verdict:"An 88-point win made the remaining bench value irrelevant." },
    { team:"Gibbs Me Her Kittle", manager:"Nate", score:164.20, optimal:193.70, efficiency:84.8, verdict:"A 37-point defense stayed benched during a comfortable win." },
    { team:"Brown Rice", manager:"Dave Jr.", score:156.90, optimal:174.05, efficiency:90.1, verdict:"Malachi Fields narrowed the hypothetical margin but could not erase it." },
    { team:"Drake It Till You Make It", manager:"Dave Sr.", score:149.15, optimal:184.40, efficiency:80.9, verdict:"The largest winning lineup leak of the week." },
    { team:"Achanesaw Massacre", manager:"Jake", score:135.90, optimal:155.50, efficiency:87.4, verdict:"A better bench card clears the median, not Nico." },
    { team:"Let’s Cut to the Chase", manager:"Jon", score:121.95, optimal:134.55, efficiency:90.6, verdict:"The Indianapolis meeting ended without a scoring decision." },
    { team:"Colonel Corn", manager:"Johnny No", score:116.95, optimal:138.05, efficiency:84.7, verdict:"Hubbard rescued a lineup that never reached the median." },
    { team:"Cooking up Collusion", manager:"Darren", score:99.25, optimal:126.15, efficiency:78.7, verdict:"The investigator left 26.90 points at the station." },
    { team:"The Price is Right", manager:"Anthony", score:89.40, optimal:107.40, efficiency:83.2, verdict:"The six-game slide reached the bottom of the efficiency desk." },
    { team:"Team PatSmear", manager:"Pat", score:84.70, optimal:120.50, efficiency:70.3, verdict:"A league-high 35.80 points were left on the bench." }
  ],
  leaders: [
    { position:"QB", player:"Caleb Williams", team:"Taylor Park Boys", points:36.75 },
    { position:"RB", player:"Jahmyr Gibbs", team:"Gibbs Me Her Kittle", points:56.20 },
    { position:"WR", player:"DeVonta Smith", team:"RI Lion’s", points:49.00 },
    { position:"TE", player:"Trey McBride", team:"Drake It Till You Make It", points:18.70 },
    { position:"DEF", player:"Jets / Commanders", team:"Taylor Park / Nate", points:24.00 }
  ],
  awards: [
    { label:"Mission Passed", winner:"Taylor Park Boys", detail:"180.15 points, a clinched berth and first place reclaimed." },
    { label:"Public Enemy No. 1", winner:"RI Lion’s", detail:"Nico posted the weekly high at 194.65." },
    { label:"Cleanest Getaway", winner:"Stefan", detail:"96.3% efficiency, best among the top two scoring teams." },
    { label:"Busted", winner:"Team PatSmear", detail:"The league-low total and 35.80 points stranded." }
  ],
  standings: week12Standings,
  bumpChart: {
    image: "/issues/2026-week-12/race-through-the-ranks-week12-fixed.svg",
    alt: "Chestnut Farms week-by-week standings bump chart extended through Week 12",
    caption: "The original race through the ranks continues into Week XII: Taylor Park retakes first, Nico jumps two places and Pat drops to the final playoff seed."
  },
  rankings: [
    { rank:1, team:"Taylor Park Boys", movement:"▲ 1", blurb:"Stefan ended the eight-game streak with 180.15 and reclaimed the city." },
    { rank:2, team:"Brown Rice", movement:"▼ 1", blurb:"The score was excellent; the opponent was better. The clinched berth softens the crash." },
    { rank:3, team:"RI Lion’s", movement:"▲ 1", blurb:"Nico owns the weekly high and a six-decision winning streak." },
    { rank:4, team:"Gibbs Me Her Kittle", movement:"▲ 1", blurb:"Gibbs detonated for 56.20 as Nate’s heater reached six." },
    { rank:5, team:"Show Me Your Tet", movement:"▲ 3", blurb:"Derric’s 177.60 was a playoff warning shot, not merely a win." },
    { rank:6, team:"Drake It Till You Make It", movement:"▲ 1", blurb:"Dave Sr. survived Nix and won by 49.90 behind Stevenson and Bijan." },
    { rank:7, team:"Cooking up Collusion", movement:"▼ 4", blurb:"Five consecutive scoring losses have turned the investigator into the suspect." },
    { rank:8, team:"Achanesaw Massacre", movement:"▼ 2", blurb:"Jake scored 135.90 but drew the most dangerous opponent on the map." },
    { rank:9, team:"Colonel Corn", movement:"▲ 1", blurb:"Hubbard keeps the upset route alive one massive harvest at a time." },
    { rank:10, team:"Team PatSmear", movement:"▼ 1", blurb:"Pat still owns the cut line but cannot repeat a 70.3% lineup card." },
    { rank:11, team:"Let’s Cut to the Chase", movement:"—", blurb:"Jon’s East Coast courtesy has left almost no margin for the final two weeks." },
    { rank:12, team:"The Price is Right", movement:"—", blurb:"Six straight scoring losses and the lowest points total demand a perfect escape." }
  ],
  playoffBracket: week12Bracket,
  trafficJam: {
    intro: "Eight playoff places, two clinched teams and ten clubs still capable of changing the bracket. Four scoring decisions remain for every manager.",
    stats: [
      { value:"2", label:"Clinched" }, { value:"8", label:"Playoff spots" }, { value:"4", label:"Decisions left" },
      { value:"3", label:"Teams at 13 wins" }, { value:"2", label:"Teams at 12 wins" }, { value:"142.52", label:"Week XII median" }
    ],
    body: [
      "Nate, Dave Sr. and Darren enter the final stretch tied at 13–11. Derric and Nico are one scoring decision back at 12–12, while Pat protects the final berth at 11–13. Jake and Johnny can erase that gap in one Sunday.",
      "Points favor the highest-scoring bubble clubs. Derric owns 1670.55, Nico 1646.40 and Jake 1608.30, so any record tie near eighth could reorder the field immediately. The interactive roadmap tracks each head-to-head and median decision across Weeks 13 and 14."
    ]
  },
  panicMeter: [
    { team:"Cooking up Collusion", level:"Five-Star Wanted", score:5, detail:"Five straight scoring losses and two direct contender games ahead." },
    { team:"Team PatSmear", level:"Cut-Line Heat", score:5, detail:"Pat holds eighth by one win with the league’s worst Week XII efficiency." },
    { team:"Achanesaw Massacre", level:"Must Steal One", score:4, detail:"Jake has useful points leverage but needs results immediately." },
    { team:"Let’s Cut to the Chase", level:"Six-Star Pursuit", score:5, detail:"Jon sits two wins below the field with only four left to collect." },
    { team:"The Price is Right", level:"Wasted", score:5, detail:"Anthony’s six-decision losing streak leaves no room for another miss." }
  ],
  noMedian: {
    intro: "Remove the weekly median and the same twelve Sundays produce a very different order. Official records remain beside the pure head-to-head results.",
    standings: [
      [1,"Taylor Park Boys","8–4","16–8","8"],[2,"Brown Rice","8–4","16–8","8"],[3,"Gibbs Me Her Kittle","7–5","13–11","6"],[4,"Drake It Till You Make It","7–5","13–11","6"],
      [5,"Show Me Your Tet","6–6","12–12","6"],[6,"RI Lion’s","6–6","12–12","6"],[7,"Cooking up Collusion","6–6","13–11","7"],[8,"Achanesaw Massacre","5–7","10–14","5"],
      [9,"Colonel Corn","5–7","10–14","5"],[10,"Team PatSmear","5–7","11–13","6"],[11,"The Price is Right","5–7","9–15","4"],[12,"Let’s Cut to the Chase","4–8","9–15","5"]
    ].map(([rank,team,record,official,medianEffect]) => ({rank:rank as number,team:team as string,record:record as string,official:official as string,medianEffect:medianEffect as string})),
    notes: [
      { headline:"Darren’s median machine", body:"Seven median wins keep Cooking up Collusion in the official top five despite a 6–6 head-to-head record." },
      { headline:"Pat loses the cut line", body:"Without the median, Team PatSmear falls behind Jake and Johnny on points among the 5–7 clubs." }
    ]
  },
  newsDesk: [
    { section:"WANTED", headline:"The Six-Decision Club", body:"Nate and Nico have each won six consecutive scoring decisions. Week 13 puts Nate against Darren and Nico against Johnny No." },
    { section:"BUSTED", headline:"The Investigation Collapses", body:"Darren has lost five straight scoring decisions and now faces Nate before a Week 14 matchup with Pat." },
    { section:"INDY", headline:"Taylor Goes Off, Giants Escape", body:"Stefan and Jon watched Jonathan Taylor erupt for the Colts in person, but Jon’s Giants spoiled the day with a 34–30 win." }
  ],
  injuryReport: {
    headline:"Wasted: The Week XII Injury Wire",
    quote:"Availability is the only currency left in the getaway bag.",
    intro:"The final regular-season stretch begins with multiple season-ending injuries and several lineup-defining return windows.",
    groups: [
      { label:"Season-Ending / Major Damage", injuries:[
        { player:"Deshaun Watson", position:"QB · Browns", injury:"Tibial plateau fracture with multi-ligament knee damage.", impact:"Season-ending surgery and an extended rehabilitation are expected." },
        { player:"Malik Washington", position:"WR · Dolphins", injury:"Torn ACL.", impact:"Out for the season; Miami’s target tree consolidates immediately." },
        { player:"Kimani Vidal", position:"RB · Chargers", injury:"Significant knee injury.", impact:"The team fears a season-ending absence." },
        { player:"Jarrian Jones", position:"DB · Jaguars", injury:"Knee injury.", impact:"Expected to miss the remainder of the season." }
      ]},
      { label:"Fantasy Lineup Alerts", injuries:[
        { player:"Colston Loveland", position:"TE · Bears", injury:"MCL sprain.", impact:"Expected to miss roughly two to four games." },
        { player:"Saquon Barkley", position:"RB · Eagles", injury:"Recurrent stinger.", impact:"Status requires monitoring after another early exit." },
        { player:"Dallas Goedert", position:"TE · Eagles", injury:"Shoulder injury; left in a sling.", impact:"Week 13 availability is uncertain." },
        { player:"Deebo Samuel", position:"WR · 49ers", injury:"Shoulder injury.", impact:"Practice participation will decide his next start." },
        { player:"Brenton Strange", position:"TE · Jaguars", injury:"Concussion.", impact:"Must clear the league protocol before returning." }
      ]},
      { label:"Quarterback Watch", injuries:[
        { player:"Justin Herbert", position:"QB · Chargers", injury:"Return progressing.", impact:"Projected to have a chance in Week 13." },
        { player:"Drake Maye", position:"QB · Patriots", injury:"Fibula injury.", impact:"Availability remains tied to pain tolerance and protection." },
        { player:"Lamar Jackson", position:"QB · Ravens", injury:"Thumb injury.", impact:"Throwing and grip strength remain the key checkpoints." },
        { player:"Jalen Hurts", position:"QB · Eagles", injury:"Lung issue.", impact:"Medical clearance, not matchup, controls the timeline." },
        { player:"Jaxson Dart", position:"QB · Giants", injury:"MCL injury.", impact:"Mobility and practice workload will guide the return." }
      ]}
    ],
    returnNote: { label:"Return Windows", player:"Kenneth Walker III and Bhayshul Tuten", detail:"Walker is tracking toward Weeks 13–14, while Tuten’s current window sits closer to Weeks 14–16. Both could alter playoff lineups immediately." }
  },
  bLeague: {
    headline:"The Escape Plan",
    deck:"Five clubs have clinched. Two more occupy the promotion lanes, while the final berth remains exposed to a last-second robbery.",
    median: week12BMedian,
    results: week12BResults,
    standings: week12BStandings,
    watch: [
      { label:"Clinched", headline:"Five tickets punched", body:"Never Gonna Gibbs You Up, hole punchers, Air Williams, Stairway to Evans and Team Nickcic4 are safely inside." },
      { label:"Bubble", headline:"Clarkness and London hold", body:"Both clubs sit 13–11, three wins ahead of the nearest chasers with four decisions remaining." },
      { label:"Week High", headline:"Air Williams takes flight", body:"A 193.45 eruption was the best B League score of Week XII." }
    ]
  },
  stockMarket: {
    up: [
      { team:"Taylor Park Boys", detail:"First place, a clinched berth and the week’s best lineup efficiency among contenders." },
      { team:"RI Lion’s", detail:"194.65 points and six straight scoring wins." },
      { team:"Show Me Your Tet", detail:"An 88.20-point win plus strong points leverage." }
    ],
    down: [
      { team:"Cooking up Collusion", detail:"Five straight scoring losses before two direct bubble games." },
      { team:"Team PatSmear", detail:"84.70 scored with 35.80 left unused." },
      { team:"The Price is Right", detail:"Six consecutive scoring losses and last in points." }
    ]
  },
  history: [],
  comingSunday: week13Preview,
};
