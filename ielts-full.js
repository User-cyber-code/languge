/* =========================================================
   IELTS — امتحانات كاملة: Listening (4 أقسام، 40 سؤال) و Academic Reading (3 نصوص، 40 سؤال)
   أسئلة بصيغة محرك التمارين: gap | mc | sel
   ========================================================= */
const MAP_SVG = `<svg viewBox="0 0 520 380" class="chart map" dir="ltr">
<rect x="10" y="10" width="500" height="330" rx="14" fill="#1d3b2a" stroke="#4fd1a5"/>
<ellipse cx="260" cy="170" rx="95" ry="60" fill="#2b5d8c"/><text x="260" y="175" text-anchor="middle" fill="#cfe6ff" font-size="14">LAKE</text>
<path d="M260 340 L260 240 M260 240 C150 240 140 110 260 100 C380 110 370 240 260 240" stroke="#c9b37e" stroke-width="5" fill="none" stroke-dasharray="2 0"/>
<rect x="225" y="336" width="70" height="14" fill="#ffb648"/><text x="260" y="370" text-anchor="middle" fill="#ffb648" font-size="13">Main entrance — Park Road</text>
<rect x="400" y="270" width="95" height="55" fill="#3a3a3a" stroke="#888"/><text x="447" y="302" text-anchor="middle" fill="#ddd" font-size="12">Car park</text>
<g font-size="18" font-weight="700" fill="#1a1205">
${[["A",195,300],["B",325,300],["C",130,170],["D",260,80],["E",390,170],["F",60,50],["G",455,50],["H",380,250]].map(([l,x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#ffb648"/><text x="${x}" y="${y+6}" text-anchor="middle">${l}</text>`).join("")}
</g><text x="460" y="30" fill="#e8ecf5" font-size="12">N ↑</text></svg>`;
const MAPOPTS = ["A","B","C","D","E","F","G","H"];

const FULL_LISTENING = {
  id:"fl1", t:"Full Listening Test 1",
  parts:[
  { n:1, t:"Part 1 — Language club membership", inst:"Questions 1–10: Complete the form. Write <b>NO MORE THAN TWO WORDS AND/OR A NUMBER</b> for each answer.",
    script:[
      ["A","Good afternoon, Riverside Language Club. How can I help you?"],
      ["B","Hello. I'd like to join the club, please. I saw a poster in the library."],
      ["A","Wonderful. I'll just take a few details. What's your name?"],
      ["B","Layla Hassan. That's H, A, double S, A, N."],
      ["A","Thank you, Layla. And your address?"],
      ["B","It's 27 Marston Road. M, A, R, S, T, O, N."],
      ["A","And the postcode?"],
      ["B","O X 3, 7 P L."],
      ["A","Lovely. Could I have a contact number?"],
      ["B","Yes, it's 07700 914 526. Oh, sorry, no, that's wrong. It's 914 562."],
      ["A","914 562. Got it. Which language would you like to study?"],
      ["B","I was thinking about Spanish, but actually I'd prefer French, because I might move to Montreal for work."],
      ["A","French it is. And what's your level? Beginner, intermediate or advanced?"],
      ["B","I studied it at school for three years, so I'd say intermediate."],
      ["A","Our intermediate groups meet on Tuesdays and Wednesdays. Tuesday is already full, I'm afraid."],
      ["B","Then Wednesday is fine."],
      ["A","Now, membership. There's a standard membership and a cheaper student membership. Are you a student?"],
      ["B","Yes, I'm doing a master's at the university."],
      ["A","Then the student membership costs forty-five pounds per term, instead of sixty."],
      ["B","Great. And can I pay by card?"],
      ["A","Of course. Just one last question: how did you hear about us?"],
      ["B","As I said, from a poster in the library."],
      ["A","Perfect. You'll receive an email with your timetable this week."]
    ],
    qs:[
      {t:"gap",q:"Name: Layla ___",a:["hassan"]},
      {t:"gap",q:"Address: 27 ___ Road",a:["marston"]},
      {t:"gap",q:"Postcode: ___",a:["ox3 7pl","ox37pl","ox3 7 pl"]},
      {t:"gap",q:"Phone: 07700 ___",a:["914562","914 562"]},
      {t:"gap",q:"Language: ___",a:["french"]},
      {t:"gap",q:"Level: ___",a:["intermediate"]},
      {t:"gap",q:"Day: ___",a:["wednesday","wednesdays"]},
      {t:"gap",q:"Type of membership: ___",a:["student"]},
      {t:"gap",q:"Cost per term: £___",a:["45","forty-five","forty five"]},
      {t:"gap",q:"Heard about the club from a ___ in the library",a:["poster"]}
    ]},
  { n:2, t:"Part 2 — Greenfield Park reopens", inst:"Questions 11–15: Label the map. Choose the correct letter, <b>A–H</b>. Questions 16–20: Choose the correct answer.", map:true,
    script:[
      ["A","Good morning, listeners. I'm delighted to tell you that Greenfield Park is finally open again after being closed for eighteen months while the lake was cleaned and its banks were repaired."],
      ["A","Let me explain the new layout. As you come in through the main entrance on Park Road, the visitor centre is immediately on your right. That's the place to pick up maps and information."],
      ["A","If you take the path to the left of the lake, you'll find the new children's playground on the west side of the lake, so parents can keep an eye on the water too."],
      ["A","The café has moved. It used to be near the entrance, but it's now at the northern end of the lake, overlooking the water."],
      ["A","For families who want to bring their own food, the picnic area is in the north-east corner of the park, among the old oak trees."],
      ["A","And the toilets are next to the car park, in the south-east corner."],
      ["A","So, what's new? The most popular addition is an outdoor gym with free exercise equipment. Tennis courts are also planned, but they won't be built until next year."],
      ["A","In summer the park is open from seven in the morning until nine in the evening, and in winter it closes at six."],
      ["A","Dog owners will be pleased to hear that dogs are welcome, but they must be kept on a lead, except in the meadow area, where they can run freely."],
      ["A","Finally, we're looking for volunteers to help plant trees on Saturday mornings. No experience is needed. Just contact the visitor centre."]
    ],
    qs:[
      {t:"sel",q:"11. Visitor centre",o:MAPOPTS,a:1},
      {t:"sel",q:"12. Children's playground",o:MAPOPTS,a:2},
      {t:"sel",q:"13. Café",o:MAPOPTS,a:3},
      {t:"sel",q:"14. Picnic area",o:MAPOPTS,a:6},
      {t:"sel",q:"15. Toilets",o:MAPOPTS,a:7},
      {t:"mc",q:"16. Why was the park closed?",o:["because of flooding","to clean and repair the lake","because of budget cuts"],a:1},
      {t:"mc",q:"17. What new facility has the park got?",o:["tennis courts","a cycling track","an outdoor gym"],a:2},
      {t:"mc",q:"18. In summer, the park closes at",o:["6 p.m.","9 p.m.","10 p.m."],a:1},
      {t:"mc",q:"19. Dogs",o:["are not allowed in the park","must always be on a lead","can run freely in one area"],a:2},
      {t:"mc",q:"20. Volunteers are needed to",o:["plant trees","work in the café","give guided tours"],a:0}
    ]},
  { n:3, t:"Part 3 — A research project on food waste", inst:"Questions 21–25: Choose the correct answer. Questions 26–30: What does the tutor say about each source? Choose from <b>A–E</b>.",
    box:"<b>A</b> too old to be useful &nbsp; <b>B</b> contains useful statistics &nbsp; <b>C</b> focuses on another country &nbsp; <b>D</b> good model for the methodology &nbsp; <b>E</b> may be difficult to obtain",
    script:[
      ["A","So, Omar, tell me why you chose food waste for your project."],
      ["B","Well, I share a kitchen with five other students, and I was shocked by how much food we throw away every week. So it came from my own experience really."],
      ["A","That's a good starting point. How are you planning to collect your data?"],
      ["B","At first I thought about questionnaires, but people tend to under-report how much they waste. So I've decided to ask households to keep food diaries for two weeks."],
      ["A","Much more reliable. How many households?"],
      ["B","I was hoping for thirty."],
      ["A","Hmm, that's very ambitious for one person. I'd suggest twenty. And the biggest problem you'll probably face is participants dropping out halfway through, so recruit a few extra."],
      ["B","Good idea. I've already done a small pilot study with three flats."],
      ["A","And what did you find?"],
      ["B","I expected bread to be the main problem, but in fact vegetables were thrown away most often, usually because people bought too many."],
      ["A","Interesting. Now, let's look at your sources. The government report on household waste is excellent, it has a lot of useful figures you can compare with."],
      ["B","What about Johnson's book? It's quite famous."],
      ["A","It is, but it was published in the nineteen-nineties. Shopping habits have changed so much that it's really too old to rely on."],
      ["B","I also found a Swedish study."],
      ["A","That's well written, but remember it deals with Sweden, where recycling systems are very different from ours."],
      ["B","And the online journal article by Martin?"],
      ["A","That's the one I'd follow most closely. The way she designed her diary study is exactly what you need."],
      ["B","Finally, I'd love to use data from a supermarket chain."],
      ["A","That would be great, but companies are often unwilling to share that kind of information, so don't depend on it."]
    ],
    qs:[
      {t:"mc",q:"21. Why did Omar choose this topic?",o:["his tutor suggested it","his own experience","the data is easy to find"],a:1},
      {t:"mc",q:"22. What method will he mainly use?",o:["interviews","questionnaires","food diaries"],a:2},
      {t:"mc",q:"23. How many households does the tutor recommend?",o:["12","20","30"],a:1},
      {t:"mc",q:"24. The tutor thinks the biggest problem will be",o:["participants leaving the study","inaccurate equipment","getting ethical approval"],a:0},
      {t:"mc",q:"25. In the pilot study, the most wasted food was",o:["bread","vegetables","dairy products"],a:1},
      {t:"sel",q:"26. The government report",o:["A","B","C","D","E"],a:1},
      {t:"sel",q:"27. Johnson's book",o:["A","B","C","D","E"],a:0},
      {t:"sel",q:"28. The Swedish study",o:["A","B","C","D","E"],a:2},
      {t:"sel",q:"29. Martin's article",o:["A","B","C","D","E"],a:3},
      {t:"sel",q:"30. Supermarket data",o:["A","B","C","D","E"],a:4}
    ]},
  { n:4, t:"Part 4 — Ancient cities of the Euphrates", inst:"Questions 31–40: Complete the notes. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.",
    script:[
      ["A","Today's lecture looks at two remarkable archaeological sites on the Euphrates in eastern Syria, not far from the modern city of Deir ez-Zor."],
      ["A","The first is Mari, located near today's border with Iraq. Mari flourished in the third and early second millennium BC, and its wealth came mainly from controlling trade along the river between Mesopotamia and the Mediterranean."],
      ["A","When French archaeologists began excavating in the nineteen-thirties, they uncovered an enormous royal palace. Inside it they found about twenty-five thousand clay tablets."],
      ["A","These tablets were written in cuneiform, a script made of wedge-shaped marks, and they tell us about diplomacy, food supplies and even everyday disputes."],
      ["A","Mari's success did not last. Around seventeen sixty BC, the city was conquered and destroyed by the Babylonian king Hammurabi."],
      ["A","Many objects from the region were later displayed in the museum of Deir ez-Zor, which became an important centre for the archaeology of the area."],
      ["A","The second site, Dura-Europos, is much younger. It was founded around three hundred BC by the successors of Alexander the Great."],
      ["A","Because its buildings are so well preserved, it is sometimes called the Pompeii of the desert."],
      ["A","The reason for this preservation is quite unusual. During a siege in the third century AD, the defenders built a huge bank of earth against the city walls, and this earth covered and protected the nearby buildings."],
      ["A","Major excavations took place in the nineteen-twenties and thirties, carried out by a team from Yale University working with French archaeologists."],
      ["A","Unfortunately, in recent years the greatest threat to both sites has been looting, that is, illegal digging to find objects to sell. Protecting this heritage is now an urgent international task."]
    ],
    qs:[
      {t:"gap",q:"Mari was located near today's border with ___",a:["iraq"]},
      {t:"gap",q:"Its wealth came mainly from controlling ___ along the river",a:["trade"]},
      {t:"gap",q:"Archaeologists found about ___ clay tablets",a:["25000","25,000","twenty-five thousand","twenty five thousand"]},
      {t:"gap",q:"The tablets were written in a script called ___",a:["cuneiform"]},
      {t:"gap",q:"Mari was destroyed by the Babylonian king ___",a:["hammurabi"]},
      {t:"gap",q:"Dura-Europos was founded around ___ BC",a:["300","three hundred"]},
      {t:"gap",q:"It is sometimes called the ___ of the desert",a:["pompeii"]},
      {t:"gap",q:"Buildings were preserved because they were covered by a bank of ___",a:["earth"]},
      {t:"gap",q:"Excavations were carried out by a team from ___ University",a:["yale"]},
      {t:"gap",q:"Today the greatest threat to the sites is ___",a:["looting"]}
    ]}
  ]
};

const FULL_READING = {
  id:"fr1", t:"Full Academic Reading Test 1", time:60,
  passages:[
  { t:"Passage 1 — The Date Palm: Tree of the Desert", inst:"Questions 1–13. You should spend about 20 minutes on this passage.",
    text:[
      "For thousands of years, the date palm (Phoenix dactylifera) has been central to life in the hot, dry regions of the Middle East and North Africa. Archaeological evidence suggests that dates were already being cultivated in Mesopotamia more than five thousand years ago, and the fruit appears frequently in ancient texts and carvings. Along the Euphrates, including the area around Deir ez-Zor, palm groves have traditionally provided not only food but also shade, building materials and income.",
      "One reason for the date palm's success is its remarkable tolerance of harsh conditions. The tree can survive extreme summer temperatures and is more tolerant of salty soil than most fruit crops. However, the popular belief that it needs very little water is misleading. While a palm can survive drought, it produces a good harvest only when its roots have regular access to water, which is why groves are usually found near rivers, springs or underground water sources. Farmers often say that the palm likes 'its feet in the water and its head in the fire'.",
      "The date palm is also unusual biologically. Each tree is either male or female, and only female trees produce fruit. In the wild, pollen is carried by the wind, but this is unreliable. For this reason, farmers have long practised hand pollination: they climb the female trees and place strands of male flowers among the female blossoms. Because one male tree can provide enough pollen for many females, commercial plantations need only a small number of male palms.",
      "A newly planted palm usually begins to bear fruit after four to eight years and may remain productive for several decades. A mature tree can yield large quantities of fruit each season, although the amount varies greatly depending on the variety, the climate and the care it receives. The fruit itself is highly nutritious, rich in natural sugars, fibre and minerals such as potassium, and it can be stored for long periods without refrigeration, which made it an ideal food for travellers crossing the desert.",
      "Almost every part of the tree has a use. The leaves are woven into baskets and mats, the fibres are twisted into rope, and the trunks have traditionally been used as beams for roofs. Even the seeds have been ground to make animal feed. In many communities, the palm was therefore regarded less as a crop than as a complete resource.",
      "Today, date production faces new challenges. In some regions, a pest known as the red palm weevil has destroyed large numbers of trees, as the insect feeds inside the trunk and is often detected only when the damage is severe. Water shortages and rising temperatures linked to climate change add further pressure. Researchers are responding by developing early detection methods and by studying traditional varieties that may be more resistant to heat and drought."
    ],
    qs:[
      {t:"sel",q:"1. Dates were grown in Mesopotamia over five thousand years ago.",o:["TRUE","FALSE","NOT GIVEN"],a:0},
      {t:"sel",q:"2. Date palms need very little water to produce a good harvest.",o:["TRUE","FALSE","NOT GIVEN"],a:1},
      {t:"sel",q:"3. Date palms are more tolerant of salty soil than most fruit crops.",o:["TRUE","FALSE","NOT GIVEN"],a:0},
      {t:"sel",q:"4. Both male and female trees produce fruit.",o:["TRUE","FALSE","NOT GIVEN"],a:1},
      {t:"sel",q:"5. Hand pollination was first introduced in the twentieth century.",o:["TRUE","FALSE","NOT GIVEN"],a:2},
      {t:"sel",q:"6. The red palm weevil is easy to detect at an early stage.",o:["TRUE","FALSE","NOT GIVEN"],a:1},
      {t:"gap",q:"7. Wind pollination is described as ___ . (ONE WORD)",a:["unreliable"]},
      {t:"gap",q:"8. A young palm starts producing fruit after four to ___ years.",a:["eight","8"]},
      {t:"gap",q:"9. Dates contain sugars, fibre and minerals such as ___ .",a:["potassium"]},
      {t:"gap",q:"10. Because dates did not need refrigeration, they were ideal for ___ .",a:["travellers","travelers"]},
      {t:"gap",q:"11. What were palm fibres made into? (ONE WORD)",a:["rope"]},
      {t:"gap",q:"12. What were palm trunks traditionally used as? (ONE WORD)",a:["beams"]},
      {t:"gap",q:"13. What were ground seeds used to make? (TWO WORDS)",a:["animal feed"]}
    ]},
  { t:"Passage 2 — How Habits Are Formed", inst:"Questions 14–26. Paragraphs A–F.",
    headings:["i. A three-step cycle","ii. Why willpower alone often fails","iii. The cost of breaking a habit","iv. Small changes, large effects","v. The brain's efficiency strategy","vi. How long a new habit really takes","vii. Habits in the animal world","viii. Changing the environment instead of the person"],
    text:[
      "A — Researchers estimate that a large proportion of our daily actions are not the result of conscious decisions but of habits. From the moment we wake up and reach for our phones to the route we take to work, much of our behaviour runs on autopilot. Far from being a weakness, this is a sign of the brain's efficiency: by turning repeated actions into automatic routines, it frees up mental resources for new problems.",
      "B — Most psychologists describe habits as a loop with three parts. First comes a cue, a signal such as a time of day, a place or an emotion. This triggers a routine, the behaviour itself. Finally, there is a reward, which tells the brain that the loop is worth remembering. Over time, the brain begins to anticipate the reward as soon as it notices the cue, and the routine becomes almost impossible to resist.",
      "C — Many people try to change bad habits simply by deciding to be stronger. Yet studies suggest that relying on self-control is surprisingly ineffective. Willpower tends to weaken when we are tired, stressed or hungry, which is exactly when old habits are most likely to return. People who appear to have excellent self-discipline often turn out to be those who avoid temptation in the first place.",
      "D — This is why experts increasingly recommend redesigning one's surroundings. Someone who wants to eat more healthily might keep fruit on the kitchen table and remove sweets from the house altogether. A student who is easily distracted might leave their phone in another room while studying. By making good behaviour easier and bad behaviour harder, people need far less willpower.",
      "E — A popular claim says that it takes exactly twenty-one days to form a habit. However, a frequently cited study from University College London found that the time varied enormously, from a few weeks to most of a year, with an average of around two months. Simple behaviours, such as drinking a glass of water after breakfast, became automatic much faster than complex ones, such as going to the gym.",
      "F — The encouraging news is that very small habits can produce significant results over time. Reading ten pages a day adds up to many books a year, and practising a language for fifteen minutes daily often achieves more than occasional long sessions. Because small habits require little effort, they are also easier to maintain, and they can gradually grow into larger ones."
    ],
    qs:[
      {t:"sel",q:"14. Paragraph A",o:["i","ii","iii","iv","v","vi","vii","viii"],a:4},
      {t:"sel",q:"15. Paragraph B",o:["i","ii","iii","iv","v","vi","vii","viii"],a:0},
      {t:"sel",q:"16. Paragraph C",o:["i","ii","iii","iv","v","vi","vii","viii"],a:1},
      {t:"sel",q:"17. Paragraph D",o:["i","ii","iii","iv","v","vi","vii","viii"],a:7},
      {t:"sel",q:"18. Paragraph E",o:["i","ii","iii","iv","v","vi","vii","viii"],a:5},
      {t:"sel",q:"19. Paragraph F",o:["i","ii","iii","iv","v","vi","vii","viii"],a:3},
      {t:"mc",q:"20. According to paragraph A, habits",o:["show a lack of intelligence","allow the brain to save effort","are formed mainly in childhood","cannot be changed"],a:1},
      {t:"mc",q:"21. What makes the brain remember a habit loop?",o:["the cue","the routine","the reward","repetition alone"],a:2},
      {t:"mc",q:"22. The UCL study found that forming a habit takes",o:["exactly 21 days","about two months on average","at least one year","the same time for everyone"],a:1},
      {t:"sel",q:"23. Willpower is often weakest when people are ___ .",o:["A tired","B rewarded","C motivated","D distracted","E autopilot","F temptation","G environment","H successful"],a:0},
      {t:"sel",q:"24. Disciplined people often simply avoid ___ .",o:["A tired","B rewarded","C motivated","D distracted","E autopilot","F temptation","G environment","H successful"],a:5},
      {t:"sel",q:"25. Experts recommend changing your ___ .",o:["A tired","B rewarded","C motivated","D distracted","E autopilot","F temptation","G environment","H successful"],a:6},
      {t:"sel",q:"26. Much daily behaviour runs on ___ .",o:["A tired","B rewarded","C motivated","D distracted","E autopilot","F temptation","G environment","H successful"],a:4}
    ]},
  { t:"Passage 3 — Can Cities Be Designed for Happiness?", inst:"Questions 27–40.",
    text:[
      "For most of the twentieth century, city planning was dominated by efficiency. Roads were widened to move cars quickly, residential areas were separated from offices and shops, and success was measured in travel times and building costs. In recent decades, however, a growing number of planners and researchers have begun to ask a different question: what kind of city makes people happy?",
      "The Danish architect Jan Gehl has argued for many years that cities should be designed 'at eye level', for people walking rather than for drivers. He points out that when streets offer interesting shopfronts, places to sit and protection from traffic, people stay longer and interact more. In my view, his central insight is difficult to dispute: a street that is pleasant to walk along is almost always a street where people feel more connected to one another.",
      "Economists have approached the question from another direction. Research associated with economists such as Bruno Frey has suggested that long commutes are one of the most reliable predictors of lower life satisfaction, and that people rarely receive enough compensation, in the form of higher salaries or larger homes, to make up for the time lost. This finding challenges the common assumption that moving further from the city centre for a bigger house is a rational trade-off.",
      "Green space is another factor that appears repeatedly in the research. Studies in several countries have linked access to parks and trees with lower stress and better mental health. The environmental psychologist Roger Ulrich famously reported that hospital patients whose windows looked out onto trees tended to recover more quickly than those facing a brick wall. While such studies cannot always prove cause and effect, the consistency of the results is striking.",
      "Not everyone is convinced that happiness can be engineered. The urban sociologist Richard Sennett has warned that perfectly planned environments may become sterile, removing the unpredictability and diversity that make cities exciting. Some of the most loved neighbourhoods in the world, he notes, grew without a master plan. I believe this criticism deserves serious attention, although it should not become an excuse for ignoring the evidence about traffic, noise and green space.",
      "Perhaps the most important lesson is that small interventions can matter as much as grand projects. Benches, street trees, safer crossings and wider pavements are relatively cheap, yet they shape daily experience for millions of people. Cities that have introduced such measures have often reported more people walking and cycling, and local businesses frequently benefit too. Whether or not cities can guarantee happiness, they can certainly remove many of the obstacles to it."
    ],
    qs:[
      {t:"sel",q:"27. Twentieth-century planning focused mainly on efficiency.",o:["YES","NO","NOT GIVEN"],a:0},
      {t:"sel",q:"28. The writer agrees with Gehl's main idea.",o:["YES","NO","NOT GIVEN"],a:0},
      {t:"sel",q:"29. Moving further away for a bigger house is always a sensible choice.",o:["YES","NO","NOT GIVEN"],a:1},
      {t:"sel",q:"30. The writer thinks Sennett's criticism should be ignored.",o:["YES","NO","NOT GIVEN"],a:1},
      {t:"sel",q:"31. Danish cities are the happiest in Europe.",o:["YES","NO","NOT GIVEN"],a:2},
      {t:"sel",q:"32. Long journeys to work reduce life satisfaction.",o:["A Jan Gehl","B Bruno Frey","C Roger Ulrich","D Richard Sennett"],a:1},
      {t:"sel",q:"33. Over-planned places may lose their excitement.",o:["A Jan Gehl","B Bruno Frey","C Roger Ulrich","D Richard Sennett"],a:3},
      {t:"sel",q:"34. A view of nature may help people get better faster.",o:["A Jan Gehl","B Bruno Frey","C Roger Ulrich","D Richard Sennett"],a:2},
      {t:"sel",q:"35. Streets should be designed for pedestrians.",o:["A Jan Gehl","B Bruno Frey","C Roger Ulrich","D Richard Sennett"],a:0},
      {t:"mc",q:"36. What does the writer say about the green-space studies?",o:["they prove that trees cause happiness","their results are remarkably consistent","they were carried out only in hospitals","they have been widely criticised"],a:1},
      {t:"mc",q:"37. According to the economists, commuters",o:["are usually well compensated","rarely receive enough compensation","prefer living in the centre","earn more than other workers"],a:1},
      {t:"mc",q:"38. Sennett points out that many popular neighbourhoods",o:["were designed by architects","developed without a master plan","have a lot of green space","are very expensive"],a:1},
      {t:"mc",q:"39. What does the writer say about small interventions?",o:["they are too expensive","they are less important than large projects","they can have a big effect at low cost","they mainly help businesses"],a:2},
      {t:"mc",q:"40. What is the writer's overall conclusion?",o:["cities can guarantee happiness","planning has no effect on happiness","cities can remove obstacles to happiness","only green space matters"],a:2}
    ]}
  ]
};

/* جدول التحويل الرسمي التقريبي (40 سؤال) */
const L_BAND = [[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[6,3.5],[4,3],[0,2.5]];
const R_BAND = [[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[6,3.5],[4,3],[0,2.5]];
const rawToBand = (raw, tbl) => tbl.find(([m]) => raw >= m)[1];
