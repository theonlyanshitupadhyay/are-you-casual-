// Fight Week data. Written by the fight-card agent (.claude/agents/fight-card.md) and checked
// by agents/validate.js before it is kept. Edit by hand only if you also run the validator:
//   node agents/validate.js data/fightweek.js
window.FIGHTWEEK = {
  "updated": "2026-12-06",
  "event": "UFC 335: Oliveira vs. Lopes",
  "short": "UFC 335",
  "date": "2026-12-12",
  "venue": "T-Mobile Arena, Las Vegas",
  "fights": [
    {"a": "Charles Oliveira", "b": "Diego Lopes", "div": "LW", "slot": "main", "note": "BMF title"},
    {"a": "Alex Pereira", "b": "Sergei Pavlovich", "div": "HW", "slot": "main", "note": "Co-main, five rounds"},
    {"a": "Brandon Moreno", "b": "Charles Johnson", "div": "FLY", "slot": "main"},
    {"a": "Damian Pinas", "b": "Christopher Ewert", "div": "LHW", "slot": "main", "note": "Ewert replaced Baisangur Susurkaev"},
    {"a": "Kyler Phillips", "b": "Ethyn Ewing", "div": "BW", "slot": "main"},
    {"a": "Bobby Green", "b": "Jared Gordon", "div": "CW", "slot": "main", "note": "165 lb catchweight, short-notice rematch"},
    {"a": "Chase Hooper", "b": "Chris Padilla", "div": "LW", "slot": "prelim"},
    {"a": "Chris Gutiérrez", "b": "Cody Haddon", "div": "BW", "slot": "prelim"},
    {"a": "Jacqueline Cavalcanti", "b": "Michelle Montague", "div": "WBW", "slot": "early"},
    {"a": "Quentin Pasley", "b": "Junior Tafa", "div": "LHW", "slot": "early"},
    {"a": "Roque Conceição Jr.", "b": "Nilson Rojas", "div": "FLY", "slot": "early"}
  ],
  "fighters": [
    {"n": "Jared Gordon", "c": "US", "d": "LW", "b": 1988, "nk": "Flash", "f": 1},
    {"n": "Chase Hooper", "c": "US", "d": "LW", "b": 1999, "nk": "The Dream", "f": 1},
    {"n": "Chris Gutiérrez", "c": "US", "d": "BW", "b": 1991, "f": 1}
  ],
  "questions": [
    {"lv": 1, "q": "What is on the line in Oliveira vs. Lopes at UFC 335?", "a": "The BMF title", "w": ["The undisputed lightweight title", "The interim lightweight title", "The featherweight title"]},
    {"lv": 1, "q": "Diego Lopes is moving up for UFC 335. Which division did he fight in before this bout?", "a": "Featherweight", "w": ["Bantamweight", "Welterweight", "Flyweight"], "added": "2026-12-06", "src": "https://en.wikipedia.org/wiki/UFC_335"},
    {"lv": 2, "q": "Where is UFC 335 being held?", "a": "T-Mobile Arena, Las Vegas", "w": ["Madison Square Garden, New York", "Etihad Arena, Abu Dhabi", "UFC Apex, Las Vegas"]},
    {"lv": 2, "q": "Who replaced Baisangur Susurkaev against Damian Pinas at UFC 335?", "a": "Christopher Ewert", "w": ["Quentin Pasley", "Junior Tafa", "Johnny Walker"]},
    {"lv": 2, "q": "Bobby Green and Jared Gordon meet at UFC 335 at what weight?", "a": "A 165 lb catchweight", "w": ["Lightweight (155 lb)", "Welterweight (170 lb)", "Featherweight (145 lb)"]},
    {"lv": 3, "q": "How did Bobby Green and Jared Gordon's first fight, in April 2023, end?", "a": "No contest after an accidental head clash", "w": ["Green won by unanimous decision", "Gordon won by split decision", "Green won by first-round TKO"], "added": "2026-12-06", "src": "https://heavy.com/sports/ufc/ufc-335-gets-short-notice-rematch/"},
    {"lv": 3, "q": "Which fighter's UFC debut was put on hold after Nikolay Veretennikov withdrew from UFC 335 injured?", "a": "Ronald Humphrey", "w": ["Ethyn Ewing", "Cody Haddon", "Nilson Rojas"], "added": "2026-12-06", "src": "https://sports.yahoo.com/mma/articles/ufc-335-gets-shakeup-addition-021517841.html"},
    {"lv": 3, "q": "Before Susurkaev pulled out, Damian Pinas had stepped in for which withdrawn fighter?", "a": "Ryan Gandra", "w": ["Johnny Walker", "Azamat Murzakanov", "Dustin Jacoby"], "added": "2026-12-06", "src": "https://en.wikipedia.org/wiki/UFC_335"},
    {"lv": 3, "q": "Which fighter's withdrawal led to her women's flyweight bout with Carli Judice being scrapped from UFC 335?", "a": "Maycee Barber", "w": ["Erin Blanchfield", "Rose Namajunas", "Manon Fiorot"], "added": "2026-12-06", "src": "https://en.wikipedia.org/wiki/UFC_335"},
    {"lv": 3, "q": "Cavalcanti vs. Montague landed on UFC 335 after being postponed from which earlier card?", "a": "UFC Fight Night: Procházka vs. Stirling", "w": ["UFC Fight Night: Adesanya vs. Magomedov", "UFC 334", "UFC 333"], "added": "2026-12-06", "src": "https://en.wikipedia.org/wiki/UFC_335"},
    {"lv": 3, "q": "Which middleweight title fight was reported for UFC 335 but fell through over a reported pay dispute?", "a": "Sean Strickland vs. Nassourdine Imavov", "w": ["Khamzat Chimaev vs. Sean Strickland", "Dricus du Plessis vs. Nassourdine Imavov", "Sean Strickland vs. Caio Borralho"]},
    {"lv": 3, "q": "Which bout was pulled from UFC 335 after Bo Nickal's injury and moved to a February 2027 Fight Night?", "a": "Joe Pyfer vs. Bo Nickal", "w": ["Bo Nickal vs. Paulo Costa", "Bo Nickal vs. Brendan Allen", "Joe Pyfer vs. Anthony Hernandez"]},
    {"lv": 3, "q": "Which UFC 335 bout was moved one week earlier to the Adesanya card instead?", "a": "Ian Machado Garry vs. Yaroslav Amosov", "w": ["Yair Rodríguez vs. Steve Garcia", "Joe Pyfer vs. Bo Nickal", "Maycee Barber vs. Carli Judice"]},
    {"lv": 2, "q": "Who is Angela Hill's opponent in her women's strawweight bout at UFC 335?", "a": "Shanelle Dyer", "w": ["Amanda Lemos", "Virna Jandiroba", "Tecia Pennington"], "added": "2026-12-06", "src": "https://heavy.com/sports/ufc/angela-hill-returns-at-ufc-335/"},
    {"lv": 2, "q": "Which fighter took a late-notice UFC 335 bout against John Yannis while on a three-fight skid?", "a": "Malcolm Wellmaker", "w": ["Marcus McGhee", "Jamie Siraj", "Otari Tanzilovi"], "added": "2026-12-06", "src": "https://heavy.com/sports/ufc/malcolm-wellmaker-short-notice-ufc-335/"},
    {"lv": 3, "q": "Yair Rodríguez vs. Steve Garcia was moved from UFC 335 to headline a Fight Night in which city?", "a": "Dallas", "w": ["Houston", "Mexico City", "Phoenix"], "src": "https://mmasucka.com/news/ufc-dallas-main-event-set-between-yair-rodriguez-steve-garcia/"}
  ],
  "sources": [
    "https://en.wikipedia.org/wiki/UFC_335",
    "https://www.ufc.com/event/ufc-335",
    "https://sports.yahoo.com/mma/articles/ufc-335-gets-shakeup-addition-021517841.html",
    "https://heavy.com/sports/ufc/ufc-335-gets-short-notice-rematch/",
    "https://mmasucka.com/news/kyler-phillips-vs-ethyn-ewing-added-to-ufc-335-main-card/",
    "https://www.espn.co.cr/mma/fightcenter/_/id/600061401/liga/ufc",
    "https://heavy.com/sports/ufc/angela-hill-returns-at-ufc-335/",
    "https://heavy.com/sports/ufc/malcolm-wellmaker-short-notice-ufc-335/",
    "https://mmasucka.com/news/malcolm-wellmaker-gets-a-chance-to-end-his-three-fight-losing-streak-against-john-yannis-at-ufc-335/"
  ]
};
