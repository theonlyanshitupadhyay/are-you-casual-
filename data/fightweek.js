// Fight Week data. Written by the fight-card agent (.claude/agents/fight-card.md) and checked
// by agents/validate.js before it is kept. Edit by hand only if you also run the validator:
//   node agents/validate.js data/fightweek.js
window.FIGHTWEEK = {
  "updated": "2026-12-30",
  "event": "UFC Fight Night: Rodríguez vs. Garcia",
  "short": "UFC Dallas",
  "date": "2027-01-16",
  "venue": "American Airlines Center, Dallas",
  "fights": [
    {"a": "Yair Rodríguez", "b": "Steve Garcia", "div": "FW", "slot": "main", "note": "Moved from UFC 335"},
    {"a": "Daniel Rodriguez", "b": "Roberto Soldić", "div": "WW", "slot": "main", "note": "Co-main, moved from UFC 336"},
    {"a": "Chidi Njokuani", "b": "Ignacio Bahamondes", "div": "WW", "slot": "main"},
    {"a": "Geoff Neal", "b": "Chris Curtis", "div": "WW", "slot": "main"},
    {"a": "Diego Ferreira", "b": "MarQuel Mederos", "div": "LW", "slot": "main"},
    {"a": "Magomed Zaynukov", "b": "Piero Guaylupo", "div": "LW", "slot": "main"},
    {"a": "Steven Asplund", "b": "Gokhan Saricam", "div": "HW", "slot": "prelim"},
    {"a": "Jackson McVey", "b": "Douglas da Lapa", "div": "MW", "slot": "prelim"},
    {"a": "Ryan Spann", "b": "Louie Sutherland", "div": "HW", "slot": "prelim"},
    {"a": "Alden Coria", "b": "Michael Aljarouj", "div": "FLY", "slot": "prelim"},
    {"a": "Kennedy Nzechukwu", "b": "Elisha Ellison", "div": "HW", "slot": "prelim"},
    {"a": "Sam Hughes", "b": "Karolina Kowalkiewicz", "div": "WSW", "slot": "prelim"},
    {"a": "John Garza", "b": "Toshiomi Kazama", "div": "BW", "slot": "prelim"}
  ],
  "fighters": [
    {"n": "Daniel Rodriguez", "c": "US", "d": "WW", "b": 1986, "nk": "D-Rod", "f": 1},
    {"n": "Roberto Soldić", "c": "HR", "d": "WW", "b": 1995, "nk": "Robocop", "f": 1},
    {"n": "Chris Curtis", "c": "US", "d": "WW", "b": 1987, "nk": "Action Man", "f": 1},
    {"n": "Chidi Njokuani", "c": "US", "d": "WW", "b": 1988, "f": 1},
    {"n": "Kennedy Nzechukwu", "c": "NG", "d": "HW", "b": 1992, "f": 1},
    {"n": "Diego Ferreira", "c": "BR", "d": "LW", "b": 1985, "al": ["Carlos Diego Ferreira"], "f": 1},
    {"n": "Douglas da Lapa", "c": "BR", "d": "MW", "b": 1999, "nk": "Robozinho", "f": 1}
  ],
  "questions": [
    {"lv": 1, "q": "Yair Rodríguez vs. Steve Garcia moved to Dallas. Which card was it first booked for?", "a": "UFC 335", "w": ["UFC 334", "UFC 336", "UFC 333"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/UFC_Fight_Night:_Rodr%C3%ADguez_vs._Garcia"},
    {"lv": 1, "q": "Which UFC title has Dallas headliner Yair Rodríguez held?", "a": "Interim featherweight title", "w": ["Undisputed featherweight title", "Interim lightweight title", "Undisputed bantamweight title"], "added": "2026-12-14", "src": "https://www.si.com/fannation/mma/news/ufc-announces-full-fight-card-year-opening-ufc-dallas-event"},
    {"lv": 2, "q": "Which arena hosts the UFC's January 16, 2027 card in Dallas?", "a": "American Airlines Center", "w": ["Toyota Center", "Dickies Arena", "Moody Center"], "added": "2026-12-14", "src": "https://www.ufc.com/event/ufc-fight-night-january-16-2027"},
    {"lv": 2, "q": "The January 2027 card is the UFC's first in Dallas since which event?", "a": "UFC 277", "w": ["UFC 185", "UFC 247", "UFC 290"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/UFC_Fight_Night:_Rodr%C3%ADguez_vs._Garcia"},
    {"lv": 2, "q": "Roberto Soldić won titles at two weights in which promotion before joining the UFC?", "a": "KSW", "w": ["Bellator", "PFL", "Oktagon MMA"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/Roberto_Soldi%C4%87"},
    {"lv": 2, "q": "Daniel Rodriguez vs. Roberto Soldić was moved to Dallas from which card?", "a": "UFC 336", "w": ["UFC 335", "UFC 337", "UFC 334"], "added": "2026-12-14", "src": "https://agentmma.com/news/92547-roberto-soldi-not-fighting-at-ufc-336-moves-to-ufc-dallas"},
    {"lv": 3, "q": "Who did Roberto Soldić beat by decision in his UFC debut at UFC 332?", "a": "Khaos Williams", "w": ["Uroš Medić", "Kevin Holland", "Alex Morono"], "added": "2026-12-14", "src": "https://www.si.com/fannation/mma/news/ufc-announces-full-fight-card-year-opening-ufc-dallas-event"},
    {"lv": 3, "q": "Who knocked out Daniel Rodriguez in 30 seconds in their August 2026 main event?", "a": "Uroš Medić", "w": ["Kevin Holland", "Santiago Ponzinibbio", "Leon Edwards"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/Daniel_Rodriguez_(fighter)"},
    {"lv": 3, "q": "Who did Daniel Rodriguez beat by unanimous decision at UFC 318 in July 2025?", "a": "Kevin Holland", "w": ["Alex Morono", "Neil Magny", "Santiago Ponzinibbio"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/Daniel_Rodriguez_(fighter)"},
    {"lv": 3, "q": "Chris Curtis comes into Dallas after a March 2026 decision loss to whom?", "a": "Myktybek Orolbai", "w": ["Max Griffin", "Roman Kopylov", "Brendan Allen"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/Chris_Curtis_(fighter)"},
    {"lv": 3, "q": "When Geoff Neal withdrew injured from UFC 330, who stepped in to face Chidi Njokuani?", "a": "Joel Álvarez", "w": ["Carlos Leal", "Jake Matthews", "Elizeu Zaleski dos Santos"], "added": "2026-12-14", "src": "https://mmasucka.com/news/ufc-330-joel-alvarez-vs-chidi-njokuani-set-after-geoff-neal-injury/"},
    {"lv": 3, "q": "Which former UFC and WEC fighter is Chidi Njokuani's older brother?", "a": "Anthony Njokuani", "w": ["Kennedy Nzechukwu", "Kamaru Usman", "Sodiq Yusuff"], "added": "2026-12-14", "src": "https://en.wikipedia.org/wiki/Chidi_Njokuani"},
    {"lv": 3, "q": "Magomed Zaynukov won his UFC debut in July 2026 against which fellow newcomer?", "a": "Damian Rzepecki", "w": ["Mateusz Rębecki", "Bolaji Oki", "Chris Padilla"], "added": "2026-12-14", "src": "https://cagesidepress.com/2026/07/25/chanco-debuts-magomed-zaynukov-beats-damian-rzepecki-at-ufc-abu-dhabi/"},
    {"lv": 2, "q": "Which country does UFC newcomer Piero Guaylupo come from?", "a": "Peru", "w": ["Chile", "Ecuador", "Colombia"], "added": "2026-12-14", "src": "https://www.sherdog.com/news/news/UFC-adds-six-fights-to-2027-Dallas-card-including-Magomed-Zaynukov-203700"},
    {"lv": 2, "q": "Karolina Kowalkiewicz's opponent Sam Hughes is based in which city?", "a": "Dallas", "w": ["Houston", "Denver", "Albuquerque"], "added": "2026-12-14", "src": "https://www.sherdog.com/news/news/UFC-adds-six-fights-to-2027-Dallas-card-including-Magomed-Zaynukov-203700"},
    {"lv": 3, "q": "Which middleweight pulled out of his Dallas bout with Robert Valentin after hurting himself in grappling training?", "a": "Gilbert Urbina", "w": ["Jackson McVey", "Duško Todorović", "Vlasto Čepo"], "added": "2026-12-26", "src": "https://mmasucka.com/news/gilbert-urbina-withdraws-from-ufc-dallas-fight-vs-robert-valentin/"},
    {"lv": 3, "q": "Douglas da Lapa makes his UFC debut in Dallas. Who did he stop on the Contender Series to earn his contract?", "a": "Davi Cabral", "w": ["Luis Francischinelli", "Greg Foster", "Emerson Richard"], "added": "2026-12-30", "src": "https://cagesidepress.com/2026/10/13/dana-whites-contender-series-season-10-week-10-results/"}
  ],
  "sources": [
    "https://www.ufc.com/event/ufc-fight-night-january-16-2027",
    "https://en.wikipedia.org/wiki/UFC_Fight_Night:_Rodr%C3%ADguez_vs._Garcia",
    "https://www.si.com/fannation/mma/news/ufc-announces-full-fight-card-year-opening-ufc-dallas-event",
    "https://www.sherdog.com/news/news/UFC-adds-six-fights-to-2027-Dallas-card-including-Magomed-Zaynukov-203700",
    "https://en.wikipedia.org/wiki/List_of_UFC_events",
    "https://agentmma.com/news/92547-roberto-soldi-not-fighting-at-ufc-336-moves-to-ufc-dallas",
    "https://mmasucka.com/news/ufc-330-joel-alvarez-vs-chidi-njokuani-set-after-geoff-neal-injury/",
    "https://cagesidepress.com/2026/07/25/chanco-debuts-magomed-zaynukov-beats-damian-rzepecki-at-ufc-abu-dhabi/",
    "https://mmasucka.com/news/gilbert-urbina-withdraws-from-ufc-dallas-fight-vs-robert-valentin/",
    "https://www.sherdog.com/fighter/Douglas-da-Lapa-374446",
    "https://www.sherdog.com/news/news/Gilbert-Urbina-withdraws-from-Robert-Valentin-bout-at-UFC-Dallas-204133",
    "https://agentmma.com/news/94147-douglas-da-lapa-to-face-jackson-mcvey-at-ufc-dallas-on-january-16",
    "https://cagesidepress.com/2026/10/13/dana-whites-contender-series-season-10-week-10-results/"
  ]
};
