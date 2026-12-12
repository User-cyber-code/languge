/* =========================================================
   IELTS — نماذج تدريب أصلية (Speaking / Listening / Reading / Writing)
   كل النصوص مكتوبة خصيصاً لهذا الموقع للتدريب.
   ========================================================= */

const IELTS_SPEAKING = [
{ id:"s1", t:"النموذج 1: الأشخاص والتأثير",
  p1:[
    { topic:"Hometown", q:[
      ["Where is your hometown?","I'm originally from Deir ez-Zor, a city in the east of Syria that lies on the banks of the Euphrates River. It's famous for its suspension bridge, which used to be the symbol of the city."],
      ["What do you like most about it?","Definitely the people and the river. Locals are incredibly generous and welcoming, and summer evenings by the Euphrates have a unique atmosphere that you can't find anywhere else."],
      ["Has your hometown changed much in recent years?","Yes, quite dramatically. The city went through very difficult years, and many areas are still being rebuilt, but people there are determined to bring it back to life."]]},
    { topic:"Work or Study", q:[
      ["Do you work or are you a student?","I'm working at the moment. I'm in sales for an energy company, and I've been doing it for about three years now."],
      ["Why did you choose this job?","To be honest, I've always enjoyed talking to people, and sales gives me the chance to solve real problems for customers while developing my communication skills."],
      ["Would you like to change your job in the future?","Possibly. I'd love to move into a training role eventually, because I find it really rewarding to help new colleagues improve."]]}
  ],
  p2:{ card:"Describe a person who has had an important influence on your life.", bullets:["who this person is","how you know them","what they have done","and explain why they have influenced you so much"],
    model:"I'd like to talk about my grandfather, who was probably the most influential person in my life. He was a carpenter in a small village, and I spent almost every summer with him when I was growing up. What I remember most is how patient he was. He would spend hours teaching me how to make simple things out of wood, and whenever I made a mistake, he never got angry. Instead, he'd smile and say that every mistake is a lesson in disguise. Beyond his skills, he was extremely generous. Even though he didn't have much money, he would often repair things for neighbours without asking for anything in return. The reason he influenced me so much is that he showed me that success isn't only about money. It's about being reliable, honest and helpful. Whenever I face a difficult situation at work today, I still ask myself what he would have done, and that usually helps me make the right decision.",
    vocab:[["a lesson in disguise","درس متخفٍّ"],["without asking for anything in return","دون مقابل"],["reliable","يُعتمد عليه"],["the most influential person","الشخص الأكثر تأثيراً"]] },
  p3:[
    ["Who do young people look up to these days?","I think nowadays young people tend to look up to celebrities and social media influencers rather than family members or teachers. This is mainly because they spend so much time online. However, I'd say that parents still have a huge influence, even if young people don't always admit it."],
    ["Do you think celebrities have a responsibility to be good role models?","To some extent, yes. Since millions of people follow them, their behaviour can shape attitudes, especially among teenagers. That said, I don't think it's fair to expect them to be perfect, because they're human beings too."],
    ["How has the role of teachers changed compared to the past?","In the past, teachers were mainly seen as the source of knowledge. These days, because information is available everywhere, their role has shifted towards guiding students, teaching them how to think critically and how to evaluate information."],
    ["Is it better to learn from your own experience or from other people's advice?","Ideally, a combination of both. Advice can save us from making obvious mistakes, but some lessons can only be learned by experiencing them personally. Personally, I remember lessons from my own mistakes far better than any advice."]
  ]},

{ id:"s2", t:"النموذج 2: السفر والسياحة",
  p1:[
    { topic:"Daily routine", q:[
      ["What is your daily routine like?","On weekdays it's fairly predictable. I get up at around six, go for a short run, and then start work at eight. In the evenings I usually cook and study English for an hour."],
      ["Which part of the day do you like most?","I'd say the early morning, because it's quiet and I can think clearly before the day gets busy."],
      ["Do you prefer to have a fixed routine?","Generally, yes. A routine helps me stay productive, although I do try to do something different at weekends so that life doesn't become boring."]]},
    { topic:"Music", q:[
      ["What kind of music do you like?","I'm into quite a wide range of music, but I mostly listen to Arabic classical music and some modern pop when I'm driving."],
      ["Did you learn to play an instrument as a child?","Unfortunately not. I always wanted to learn the oud, but I never had the opportunity. Maybe I'll take it up one day."],
      ["Has the way people listen to music changed?","Absolutely. Almost everyone streams music on their phones now, whereas in the past people used to buy CDs or listen to the radio."]]}
  ],
  p2:{ card:"Describe a memorable trip you have taken.", bullets:["where you went","who you went with","what you did there","and explain why it was memorable"],
    model:"The trip I'd like to describe is a weekend I spent in the Swiss Alps with two close friends about two years ago. We had been planning it for months, so we were incredibly excited. We took the train from Zurich, and the journey itself was breathtaking, with snowy mountains and crystal-clear lakes on both sides. Once we arrived, we stayed in a small wooden guesthouse run by an elderly couple who made us feel at home. During the day we went hiking, and on the second day we took a cable car to the top of a mountain, where the view was absolutely stunning. What made the trip so memorable, though, was something unexpected. On the way back, our train was cancelled because of heavy snow, and we ended up spending the night in a tiny village. The locals invited us to a traditional dinner, and we spent the whole evening laughing and sharing stories. Sometimes the unplanned moments turn out to be the best ones, and that's exactly what happened.",
    vocab:[["breathtaking","يخطف الأنفاس"],["made us feel at home","جعلونا نشعر كأننا في بيتنا"],["we ended up","انتهى بنا الأمر"],["turn out to be","يتبين أنه"]] },
  p3:[
    ["Why do people like to travel?","There are many reasons, but I think the main one is the desire to escape from everyday routine. Travelling allows people to relax, experience different cultures and, in many cases, see their own lives from a new perspective."],
    ["What are the negative effects of tourism on local communities?","Mass tourism can cause serious problems. For example, housing prices often rise because apartments are rented to tourists, which pushes locals out. It can also damage the environment and, in some cases, cause traditional culture to become commercialised."],
    ["Do you think people will travel more or less in the future?","It's hard to say. On the one hand, flights are becoming more accessible. On the other hand, concerns about climate change might encourage people to travel less, or at least to choose closer destinations and greener transport."],
    ["Is it better to travel alone or in a group?","Both have their advantages. Travelling alone gives you complete freedom and forces you to talk to locals, whereas travelling in a group is safer and usually more fun. I'd personally choose a small group of close friends."]
  ]},

{ id:"s3", t:"النموذج 3: المهارات والتعليم",
  p1:[
    { topic:"Food", q:[
      ["What is your favourite food?","I'd have to say my mother's stuffed vine leaves. Nobody makes them quite like she does, and they always remind me of family gatherings."],
      ["Do you prefer eating at home or in restaurants?","Mostly at home, because it's healthier and cheaper. Having said that, I love trying new restaurants on special occasions."],
      ["Is cooking popular among young people in your country?","It's becoming more popular, partly thanks to cooking videos on social media. Many young people now enjoy experimenting with recipes from other countries."]]},
    { topic:"Weather", q:[
      ["What's the weather usually like where you live?","Where I live now, in Germany, it's quite changeable. Summers are mild, but winters can be grey and pretty cold."],
      ["What's your favourite season?","Spring, without a doubt. Everything turns green, the days get longer, and people seem much happier."],
      ["Does the weather affect your mood?","Definitely. When it's been grey and rainy for weeks, I find it harder to stay motivated, so I try to exercise more in winter."]]}
  ],
  p2:{ card:"Describe a skill you learned that you think is very useful.", bullets:["what the skill is","when and how you learned it","how difficult it was to learn","and explain why you think it is useful"],
    model:"A skill I learned that has turned out to be incredibly useful is touch typing, which means typing without looking at the keyboard. I learned it about five years ago when I started my first office job and realised that I was much slower than my colleagues. I decided to practise for twenty minutes every evening using a free online program. At first, it was surprisingly frustrating, because I had to unlearn my old habit of using only two fingers, and for the first couple of weeks I was actually slower than before. However, I forced myself to keep going, and after about two months my speed had more than doubled. I think it's useful for several reasons. Firstly, it saves me a huge amount of time at work, since I write dozens of emails every day. Secondly, because I don't need to look at the keyboard, I can focus entirely on what I'm writing, so my writing has become clearer. Finally, it taught me that with consistent practice, almost any skill can be learned.",
    vocab:[["turned out to be","تبيّن أنه"],["unlearn an old habit","التخلص من عادة قديمة"],["consistent practice","التدريب المنتظم"],["more than doubled","تضاعف أكثر من مرتين"]] },
  p3:[
    ["What skills do children need to learn at school today?","Apart from traditional subjects, I'd argue that children need to develop digital literacy and critical thinking. They also need soft skills, such as teamwork and communication, because these are essential in almost every career."],
    ["Is it better to learn practical skills or academic knowledge?","I think it depends on the person's goals. Academic knowledge provides a solid foundation, but practical skills are often what employers value most. Ideally, education systems should combine the two more effectively."],
    ["How has technology changed the way people learn?","It has completely transformed learning. People can now study almost anything online, often for free, and at their own pace. The downside is that online learning requires a lot of self-discipline, which not everyone has."],
    ["Should adults continue learning throughout their lives?","Absolutely. The job market is changing so rapidly that skills which were valuable ten years ago may now be outdated. Lifelong learning also keeps the brain active, which is beneficial as people get older."]
  ]},

{ id:"s4", t:"النموذج 4: التكنولوجيا",
  p1:[
    { topic:"Mobile phones", q:[
      ["How often do you use your mobile phone?","Far too often, to be honest! I use it constantly for work, messages and navigation, so it's probably the first and last thing I look at every day."],
      ["What do you mainly use it for?","Mostly for communication, especially messaging apps, but I also use it to learn languages and listen to podcasts on my way to work."],
      ["Could you live without your phone for a week?","I think I could, but it would be challenging. I'd probably feel disconnected at first, although I suspect it might actually be quite relaxing."]]},
    { topic:"Reading", q:[
      ["Do you like reading?","Yes, I do, although I don't read as much as I'd like to. I mostly read non-fiction, especially books about psychology and business."],
      ["Do you prefer paper books or e-books?","Paper books, definitely. I find it easier to concentrate, and I like being able to write notes in the margins."],
      ["Do you think children read less than in the past?","Generally speaking, yes. Children today have so many entertainment options that reading for pleasure has become less common."]]}
  ],
  p2:{ card:"Describe a piece of technology that you find useful.", bullets:["what it is","when you started using it","how you use it","and explain why you find it useful"],
    model:"I'd like to talk about my noise-cancelling headphones, which I bought about a year and a half ago. I started using them when I moved into a flat on a very busy street, and the constant noise from traffic was making it almost impossible to concentrate. A friend recommended them, and although they were quite expensive, I decided to give them a try. Now I use them every single day. In the morning I wear them on the train to listen to English podcasts, and when I'm working from home, I switch on the noise-cancelling mode so that I can focus completely. I even use them on flights, which makes long journeys far less exhausting. The main reason I find them so useful is that they've noticeably improved my productivity. Before, I was easily distracted, but now I can work for longer periods without interruption. They've also helped my English, because I listen to so much more audio than before. All in all, they were one of the best investments I've ever made.",
    vocab:[["give them a try","أجرّبها"],["noticeably improved","حسّن بشكل ملحوظ"],["without interruption","بدون مقاطعة"],["the best investment","أفضل استثمار"]] },
  p3:[
    ["Has technology made people's lives better or worse?","Overall, I'd say better. Technology has made communication instant and given people access to healthcare and education that were unimaginable before. However, it has also created new problems, such as addiction to screens and a decline in face-to-face interaction."],
    ["Do you think older people find it hard to use new technology?","Many of them do, mainly because they didn't grow up with it. Interfaces change constantly, which can be confusing. That said, I've noticed that more and more older people are becoming confident users, especially when family members help them."],
    ["Will robots replace human workers in the future?","Robots will certainly replace some jobs, particularly repetitive ones in factories. Nevertheless, I believe new jobs will be created at the same time. Roles that require creativity, empathy and complex decision-making are unlikely to be automated any time soon."],
    ["Should governments limit how much time children spend online?","I don't think governments should control it directly, as that's mainly the parents' responsibility. However, governments could run awareness campaigns and regulate apps that are designed to be addictive."]
  ]},

{ id:"s5", t:"النموذج 5: المجتمع ومساعدة الآخرين",
  p1:[
    { topic:"Friends", q:[
      ["Do you have many friends?","I wouldn't say many, but I have a small circle of close friends whom I really trust. I think quality matters more than quantity."],
      ["How often do you see your friends?","Since we live in different cities now, we mostly keep in touch online, but we try to meet up at least a few times a year."],
      ["What makes someone a good friend?","For me, a good friend is someone who's honest with you, even when it's difficult, and who supports you when things go wrong."]]},
    { topic:"Free time", q:[
      ["What do you usually do in your free time?","I like to keep active, so I often play football or go cycling. When I want to relax, I watch documentaries."],
      ["Do you prefer spending free time alone or with others?","It depends on my mood. After a busy week I sometimes need time alone to recharge, but generally I enjoy being with friends."],
      ["Do people have more free time now than in the past?","I'd say they have less, or at least it feels that way, because work emails and messages follow us everywhere."]]}
  ],
  p2:{ card:"Describe a time when you helped someone.", bullets:["who you helped","what the situation was","how you helped them","and explain how you felt about it"],
    model:"I'd like to describe a time when I helped an elderly neighbour of mine, Mrs Weber, last winter. She lives alone on the floor below me, and one evening I noticed that her lights had been off for two days, which was unusual. I knocked on her door, and when she finally answered, it turned out that she had slipped on the ice and badly hurt her ankle. She couldn't walk properly and hadn't been able to go shopping. Her family lives abroad, so she didn't want to bother anyone. First, I called a doctor who came to check on her. Then, for the next three weeks, I did her grocery shopping, picked up her medicine from the pharmacy and sometimes just sat with her for a cup of tea so that she wouldn't feel lonely. Honestly, it didn't take much effort, but it clearly meant a lot to her. I felt really good about it, and it reminded me how important it is to look out for the people around us. Since then, we've become good friends, and she even helps me with my German.",
    vocab:[["it turned out that","تبيّن أن"],["check on someone","يطمئن على أحد"],["it meant a lot to her","عنى لها الكثير"],["look out for others","يهتم بالآخرين"]] },
  p3:[
    ["Why do some people volunteer?","People volunteer for different reasons. Some genuinely want to give something back to their community, while others do it to gain experience for their CV. In many cases, it's a mixture of both, and I don't see anything wrong with that."],
    ["Are people less helpful to strangers than in the past?","In big cities, possibly. People are busier and more cautious, partly because of safety concerns. However, during crises, such as natural disasters, you often see an incredible amount of solidarity, which suggests that people are still fundamentally helpful."],
    ["Should schools make community service compulsory?","I think it's a good idea in principle, because it teaches young people empathy and responsibility. That said, if it's compulsory, some students might see it as a burden rather than an opportunity, so it needs to be designed carefully."],
    ["Who should take care of elderly people: the family or the government?","I believe it should be a shared responsibility. Families provide emotional support that no institution can replace, but the government should ensure that elderly people have access to healthcare and financial security."]
  ]},

{ id:"s6", t:"النموذج 6: المدن والسكن",
  p1:[
    { topic:"Accommodation", q:[
      ["Do you live in a house or an apartment?","I live in a two-bedroom apartment on the third floor of an old building near the city centre."],
      ["What's your favourite room in your home?","Probably the living room, because it gets plenty of sunlight and that's where I relax and read in the evenings."],
      ["Would you like to move to a different home in the future?","Yes, eventually I'd like to live in a house with a garden, ideally somewhere a bit quieter."]]},
    { topic:"Shopping", q:[
      ["Do you enjoy shopping?","Not particularly. I see it more as a necessity, so I usually know exactly what I want before I go."],
      ["Do you prefer shopping online or in stores?","For electronics and books I shop online because it's cheaper, but for clothes I prefer stores, since I like to try things on."],
      ["Has shopping changed in your country recently?","Very much so. Online shopping has grown enormously, and many small shops have unfortunately closed as a result."]]}
  ],
  p2:{ card:"Describe a place in your city that you like to visit.", bullets:["where it is","how often you go there","what you do there","and explain why you like it"],
    model:"One place I really love in my city is a small park by the river, which is about a ten-minute walk from my apartment. It isn't famous or particularly large, but it has a calm atmosphere that I find very special. I go there at least twice a week, usually in the early evening after work. Most of the time I just walk along the river path, listen to a podcast or sit on a bench and watch people. At weekends there's often a small farmers' market, so I buy fresh bread and vegetables there. The reason I like it so much is that it helps me switch off. My job can be quite stressful, and spending even half an hour surrounded by trees and water clears my head. It's also a great place to observe local life: families having picnics, elderly people playing chess and children feeding the ducks. In a city that's often noisy and crowded, this park feels like a little escape, and I honestly think it has made a real difference to my mental health.",
    vocab:[["switch off","أفصل عن الضغط"],["clears my head","يصفّي ذهني"],["a little escape","مهرب صغير"],["made a real difference","أحدث فرقاً حقيقياً"]] },
  p3:[
    ["What are the advantages of living in a big city?","The main advantages are better job opportunities, public transport and access to services such as hospitals and universities. Big cities also tend to be more diverse, so there's a wider range of cultural activities."],
    ["Why are housing prices rising in many cities?","There are several factors. Firstly, more people are moving to cities for work, which increases demand. Secondly, construction hasn't kept up with that demand. Finally, in some places, properties are bought as investments and left empty, which reduces supply even further."],
    ["How could cities be made more pleasant to live in?","Cities could invest in more green spaces and reduce car traffic by improving public transport and cycling lanes. Making neighbourhoods more walkable would also reduce pollution and encourage people to interact more."],
    ["Do you think more people will live in the countryside in the future?","There might be a slight shift, especially since remote working has become more common. However, I don't think it will reverse the general trend, because most jobs and services are still concentrated in urban areas."]
  ]}
];

/* ---------- Listening ---------- */
const IELTS_LISTENING = [
{ id:"l1", t:"Section 1 — حجز قاعة في مركز مجتمعي", ar:"محادثة هاتفية: أكمل النموذج (كلمة واحدة أو رقم)",
  script:[
    ["A","Good morning, Riverside Community Centre. How can I help you?"],
    ["B","Hi, I'd like to book a room for a birthday party, please."],
    ["A","Of course. Can I take your name first?"],
    ["B","Yes, it's Sarah Collins. That's C, O, double L, I, N, S."],
    ["A","Thank you. And a contact number?"],
    ["B","It's 0 7 9 4 6, 5 5 2 1 8 3."],
    ["A","Lovely. What date were you thinking of?"],
    ["B","Saturday the fourteenth of June, if possible."],
    ["A","Let me check. Yes, the garden room is free that day. How many guests are you expecting?"],
    ["B","Around thirty-five, including the children."],
    ["A","The garden room holds up to forty, so that's fine. It costs eighty pounds for four hours."],
    ["B","That sounds good. Is there a kitchen we can use?"],
    ["A","Yes, the kitchen is included, but if you'd like us to provide tables and chairs, there's an extra charge of fifteen pounds."],
    ["B","We'll need those, yes. And can we bring our own music?"],
    ["A","Certainly, but the music must stop by nine p.m. because of the neighbours."],
    ["B","No problem. How do I pay the deposit?"],
    ["A","You can pay a deposit of twenty pounds online, or in cash at reception."],
    ["B","I'll do it online. Thank you so much!"]
  ],
  qs:[
    { type:"gap", q:"Surname: ______", a:["collins"] },
    { type:"gap", q:"Phone number: 07946 ______", a:["552183","552 183"] },
    { type:"gap", q:"Date: Saturday ______ June", a:["14","14th","fourteenth","the fourteenth"] },
    { type:"gap", q:"Number of guests: about ______", a:["35","thirty-five","thirty five"] },
    { type:"gap", q:"Room name: the ______ room", a:["garden"] },
    { type:"gap", q:"Room price: £______ for four hours", a:["80","eighty"] },
    { type:"gap", q:"Extra charge for tables and chairs: £______", a:["15","fifteen"] },
    { type:"gap", q:"Music must stop by ______ p.m.", a:["9","nine"] },
    { type:"mcq", q:"How will Sarah pay the deposit?", o:["In cash at reception","Online","By cheque"], a:1 }
  ]},
{ id:"l2", t:"Section 2 — جولة في متحف المدينة", ar:"مونولوج: اختر الإجابة الصحيحة",
  script:[
    ["A","Good morning, everyone, and welcome to the City Museum. My name is David, and I'll be giving you some information before you start exploring."],
    ["A","First of all, the museum is open every day from nine thirty until five thirty, except on Mondays, when we close at one o'clock for cleaning."],
    ["A","On the ground floor, you'll find our main exhibition about the history of the city. Please note that the Roman gallery on the first floor is closed this month because of renovation work."],
    ["A","If you're feeling hungry, our café is on the top floor. It has a wonderful view of the river, and students get a ten percent discount."],
    ["A","We also offer free guided tours. These start at eleven and at three from the main entrance and last about forty-five minutes."],
    ["A","Photography is allowed in most areas, but please don't use flash, as it can damage older objects."],
    ["A","Finally, if you'd like to visit the special exhibition on ancient Egypt, there's a separate ticket that costs six pounds. Enjoy your visit!"]
  ],
  qs:[
    { type:"mcq", q:"On Mondays, the museum closes at", o:["1 p.m.","5:30 p.m.","9:30 a.m."], a:0 },
    { type:"mcq", q:"Which part of the museum is closed this month?", o:["The main exhibition","The Roman gallery","The café"], a:1 },
    { type:"mcq", q:"Where is the café?", o:["On the ground floor","On the first floor","On the top floor"], a:2 },
    { type:"mcq", q:"Who gets a discount in the café?", o:["Children","Students","Senior citizens"], a:1 },
    { type:"mcq", q:"The guided tours last about", o:["30 minutes","45 minutes","an hour"], a:1 },
    { type:"mcq", q:"Visitors are not allowed to", o:["take photos","use flash","enter with bags"], a:1 },
    { type:"gap", q:"The Egypt exhibition ticket costs £______", a:["6","six"] }
  ]},
{ id:"l3", t:"Section 3 — طالبان يخططان لعرض تقديمي", ar:"نقاش أكاديمي: اختر وأكمل",
  script:[
    ["A","So, Tom, we need to decide on a topic for our presentation. It's due in three weeks."],
    ["B","I know. I was thinking we could do something on renewable energy, maybe solar power."],
    ["A","Hmm, a lot of groups are doing solar. What about wind energy in coastal towns? There's less research on that."],
    ["B","Good point. That would make it more original. Where should we start?"],
    ["A","I think we should begin with a survey of local residents to see what they think about wind farms."],
    ["B","Okay. I can design the questionnaire, since I did something similar last year."],
    ["A","Great. Then I'll focus on the statistics and make the graphs."],
    ["B","How long should the presentation be?"],
    ["A","Professor Hall said twenty minutes, plus five minutes for questions."],
    ["B","And we should meet again on Thursday to check our progress."],
    ["A","Thursday works. Let's meet in the library at two."]
  ],
  qs:[
    { type:"mcq", q:"Why do they reject solar power as a topic?", o:["It is too difficult","Many other groups chose it","There is no data"], a:1 },
    { type:"gap", q:"Final topic: ______ energy in coastal towns", a:["wind"] },
    { type:"mcq", q:"Who will design the questionnaire?", o:["Tom","The woman","Professor Hall"], a:0 },
    { type:"gap", q:"The woman will work on the statistics and the ______", a:["graphs","graph"] },
    { type:"gap", q:"Presentation length: ______ minutes", a:["20","twenty"] },
    { type:"gap", q:"Next meeting: Thursday at ______ in the library", a:["2","two","2pm","2 pm","two o'clock"] }
  ]}
];

/* ---------- Reading ---------- */
const IELTS_READING = [
{ id:"r1", t:"Passage 1 — Why We Sleep", time:20,
  text:[
    "For centuries, sleep was considered a passive state in which the body simply rested. Scientists now know that this view was mistaken. During sleep, the brain remains highly active, carrying out processes that are essential for memory, learning and physical health.",
    "One of the most important functions of sleep is the consolidation of memory. Research suggests that information learned during the day is replayed and reorganised in the brain at night. In one well-known experiment, students who slept after learning a list of words remembered significantly more of them the following day than students who stayed awake for the same period.",
    "Sleep also plays a key role in clearing waste from the brain. A system discovered relatively recently, known as the glymphatic system, becomes far more active during deep sleep. It removes proteins that build up during waking hours, some of which have been linked to conditions such as Alzheimer's disease.",
    "Despite these benefits, many adults sleep less than the recommended seven to nine hours. Long working hours, the use of screens late at night and irregular schedules are among the most common causes. The light emitted by phones and laptops, in particular, can delay the release of melatonin, a hormone that helps regulate the sleep cycle.",
    "Experts recommend several simple strategies to improve sleep quality. Going to bed and waking up at the same time every day, even at weekends, helps to stabilise the body's internal clock. Keeping the bedroom cool and dark and avoiding caffeine in the afternoon can also make a noticeable difference. Interestingly, while short naps can improve alertness, naps longer than thirty minutes may leave people feeling more tired."
  ],
  qs:[
    { type:"tfng", q:"Scientists used to believe that the brain was inactive during sleep.", a:"TRUE" },
    { type:"tfng", q:"Students who slept after studying remembered more words.", a:"TRUE" },
    { type:"tfng", q:"The glymphatic system was discovered in the nineteenth century.", a:"FALSE" },
    { type:"tfng", q:"Most teenagers sleep more than adults.", a:"NOT GIVEN" },
    { type:"tfng", q:"Screen light can delay the release of melatonin.", a:"TRUE" },
    { type:"tfng", q:"Experts recommend sleeping later at weekends.", a:"FALSE" },
    { type:"gap", q:"Adults are recommended to sleep between seven and ______ hours.", a:["nine","9"] },
    { type:"gap", q:"Naps longer than ______ minutes may make people feel more tired.", a:["thirty","30"] }
  ]},
{ id:"r2", t:"Passage 2 — The Rise of Urban Gardening", time:20,
  text:[
    "In cities around the world, empty rooftops, abandoned car parks and narrow balconies are being transformed into productive gardens. Urban gardening, once seen as a hobby for a small number of enthusiasts, has become a significant movement with social, environmental and economic benefits.",
    "The most obvious advantage is access to fresh food. In many low-income neighbourhoods, often described as food deserts, residents have limited access to affordable fruit and vegetables. Community gardens allow them to grow their own produce at a fraction of the cost of buying it in supermarkets.",
    "However, the benefits go beyond nutrition. Studies conducted in several European cities found that people who took part in community gardening reported lower levels of stress and a stronger sense of belonging. Gardens provide a space where neighbours of different ages and backgrounds can meet and cooperate, which is increasingly rare in busy urban environments.",
    "From an environmental perspective, green roofs and gardens help to reduce the so-called urban heat island effect, in which cities become significantly warmer than surrounding rural areas. Plants absorb heat and rainwater, reducing both temperatures and the risk of flooding during heavy storms.",
    "Critics, though, point out several challenges. Soil in cities may be contaminated with heavy metals, so it must be tested before food is grown. In addition, the land used for gardens is often only available temporarily, and many projects have been forced to close when developers decided to build on the site. Supporters argue that city governments should protect such spaces through long-term planning policies."
  ],
  qs:[
    { type:"mcq", q:"According to the passage, urban gardening was previously seen as", o:["a solution to hunger","a hobby for a few people","a government programme","an expensive activity"], a:1 },
    { type:"mcq", q:"What is a food desert?", o:["An area with poor access to affordable fresh food","A garden in a dry climate","A supermarket with high prices","A rooftop without plants"], a:0 },
    { type:"mcq", q:"European studies found that gardeners", o:["ate more meat","earned more money","felt less stressed","moved house less often"], a:2 },
    { type:"tfng", q:"Green roofs can reduce the risk of flooding.", a:"TRUE" },
    { type:"tfng", q:"All urban soil is safe for growing food.", a:"FALSE" },
    { type:"tfng", q:"Most urban gardens are owned by the people who use them.", a:"NOT GIVEN" },
    { type:"gap", q:"Cities becoming warmer than rural areas is called the urban heat ______ effect.", a:["island"] }
  ]}
];

/* ---------- Writing ---------- */
const IELTS_WRITING = [
{ id:"w1", task:2, kind:"Opinion (Agree/Disagree)", min:250, time:40,
  prompt:"Some people believe that university education should be free for all students. To what extent do you agree or disagree?",
  plan:"<b>المقدمة:</b> أعد صياغة السؤال + رأيك الواضح.<br><b>الفقرة 1:</b> السبب الأول لرأيك + مثال.<br><b>الفقرة 2:</b> السبب الثاني + مثال (أو الرأي المعاكس وردّك عليه).<br><b>الخاتمة:</b> لخّص رأيك بكلمات مختلفة.",
  model:"It is often argued that higher education should be provided free of charge to every student. While I accept that this policy would place a considerable burden on public finances, I largely agree that university education should be free, as it promotes equal opportunity and benefits society as a whole.\n\nThe most compelling reason for free tuition is that it gives talented students from low-income families the same chances as their wealthier peers. When fees are high, many capable young people are discouraged from applying, or they graduate with debts that limit their choices for years. In countries such as Germany, where public universities charge little or no tuition, students are able to choose subjects based on interest and ability rather than on future salary alone.\n\nFurthermore, a well-educated population benefits the entire economy. Graduates are more likely to be employed, to earn higher incomes and therefore to pay more tax over their lifetimes. They also contribute to research and innovation, which drives long-term growth. From this perspective, funding university education should be seen not as a cost but as an investment.\n\nAdmittedly, free education is expensive, and governments must find the money through taxation. However, this challenge could be addressed by limiting free places to subjects that meet national needs or by requiring graduates with high incomes to contribute a small percentage of their earnings later.\n\nIn conclusion, although free university education has financial implications, I firmly believe its advantages in terms of fairness and economic development outweigh the drawbacks." },
{ id:"w2", task:2, kind:"Discussion (Both views)", min:250, time:40,
  prompt:"Some people think that children should start learning a foreign language at primary school, while others believe they should wait until secondary school. Discuss both views and give your own opinion.",
  plan:"<b>المقدمة:</b> الرأيان باختصار + رأيك.<br><b>الفقرة 1:</b> حجج البدء المبكر.<br><b>الفقرة 2:</b> حجج الانتظار.<br><b>الخاتمة:</b> رأيك مع سبب.",
  model:"There is ongoing debate about the ideal age for children to begin learning a foreign language. Some argue that it should start at primary school, whereas others feel it is more effective to wait until secondary school. In my view, starting early is clearly preferable.\n\nThose in favour of early learning point out that young children acquire languages more naturally. They are generally less afraid of making mistakes and are better at imitating sounds, which often results in more accurate pronunciation. Moreover, learning a second language at a young age can broaden children's understanding of other cultures and develop cognitive skills such as problem-solving.\n\nOn the other hand, opponents argue that primary school pupils should first build a strong foundation in their mother tongue, as well as in maths and literacy. They also note that lessons at this level are often limited to one or two hours per week, which may not be enough to achieve real progress. According to this view, older students, who are more disciplined and can understand grammar explicitly, make faster progress in a shorter time.\n\nWhile these concerns are valid, I believe the benefits of early exposure outweigh them. The issue of limited lesson time could be solved by integrating the language into other subjects, such as music or art, rather than by postponing it altogether.\n\nIn conclusion, although older learners may progress quickly, I am convinced that introducing foreign languages at primary school gives children a natural advantage that is difficult to gain later." },
{ id:"w3", task:2, kind:"Problem & Solution", min:250, time:40,
  prompt:"In many cities, traffic congestion is becoming a serious problem. What are the main causes of this problem, and what measures could be taken to solve it?",
  plan:"<b>المقدمة:</b> أعد صياغة المشكلة.<br><b>الفقرة 1:</b> سببان رئيسيان مع شرح.<br><b>الفقرة 2:</b> حلان مناسبان لهذه الأسباب.<br><b>الخاتمة:</b> تلخيص.",
  model:"Traffic congestion has become a daily reality in cities across the world, causing delays, pollution and stress. This essay will examine the main causes of this problem and suggest some practical solutions.\n\nThe primary cause of congestion is the rapid increase in private car ownership. As incomes have risen, many families have bought one or even two cars, and most of these vehicles carry only a single passenger. A second factor is poor urban planning. In many cities, residential areas are located far from business districts, and public transport is either unreliable or inconvenient, which leaves commuters with little choice but to drive.\n\nSeveral measures could help to tackle these issues. Firstly, governments should invest heavily in fast, affordable and frequent public transport. When metro and bus systems are efficient, as in cities like Singapore, many people willingly leave their cars at home. Secondly, authorities could introduce congestion charges, requiring drivers to pay a fee to enter the city centre at peak times. London's experience shows that such schemes can significantly reduce traffic while also generating funds for public transport. In addition, encouraging flexible working hours and remote work would spread journeys more evenly throughout the day.\n\nIn conclusion, traffic congestion is mainly caused by the growing number of private vehicles and inadequate planning. A combination of better public transport, financial incentives and flexible working arrangements offers the most effective way to address it." },
{ id:"w4", task:2, kind:"Advantages & Disadvantages", min:250, time:40,
  prompt:"More and more people are choosing to work from home. Do the advantages of this trend outweigh the disadvantages?",
  plan:"<b>المقدمة:</b> أعد صياغة + رأيك (هل المزايا أكبر؟).<br><b>الفقرة 1:</b> المزايا.<br><b>الفقرة 2:</b> العيوب.<br><b>الخاتمة:</b> الحكم النهائي.",
  model:"In recent years, a growing number of employees have started working from home rather than commuting to an office. Although this trend has some drawbacks, I believe its benefits are more significant.\n\nThe most obvious advantage of remote work is the time and money saved on commuting. Employees who previously spent two hours a day travelling can use this time to rest, exercise or spend time with their families, which often improves both wellbeing and productivity. Furthermore, working from home offers greater flexibility, allowing parents in particular to balance professional and family responsibilities more easily. Companies also benefit, as they can reduce office costs and recruit talented staff regardless of where they live.\n\nHowever, there are certain disadvantages. Many remote workers report feeling isolated, as they miss the informal conversations and social contact of an office environment. In addition, the boundary between work and private life can become blurred, leading some people to work longer hours than before. Communication within teams may also be slower when colleagues cannot simply walk over to each other's desks.\n\nNevertheless, these problems can largely be managed. Regular video meetings, occasional office days and clear working hours can reduce isolation and prevent overwork. By contrast, the benefits of reduced commuting and increased flexibility are difficult to achieve in any other way.\n\nIn conclusion, while working from home presents some challenges, I am convinced that its advantages clearly outweigh its disadvantages, provided that employers and employees establish sensible routines." },
{ id:"w5", task:1, kind:"Task 1 — Bar Chart", min:150, time:20,
  prompt:"The chart below shows the percentage of people in four age groups who used the internet daily in a European country in 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  chart:{ labels:["16-24","25-44","45-64","65+"], series:[["2010",[82,70,45,12]],["2020",[98,94,80,48]]], unit:"%" },
  plan:"<b>المقدمة:</b> أعد صياغة ما يُظهره الرسم.<br><b>النظرة العامة (Overview):</b> أهم اتجاهين بدون أرقام — أهم فقرة!<br><b>فقرة 1:</b> تفاصيل 2010 بالأرقام.<br><b>فقرة 2:</b> تفاصيل 2020 والمقارنة.<br>⚠️ لا تكتب رأيك ولا خاتمة.",
  model:"The bar chart compares the proportion of people in four different age groups who used the internet on a daily basis in a European country in 2010 and 2020.\n\nOverall, daily internet use increased in every age group over the decade. Younger people were the most frequent users in both years, while the oldest group recorded the most dramatic growth.\n\nIn 2010, 82% of those aged 16 to 24 went online every day, followed by 70% of people aged 25 to 44. Daily use was considerably lower among the 45-64 age group, at 45%, and only 12% of people over 65 used the internet daily.\n\nBy 2020, the figures had risen substantially. Almost all young people (98%) and 94% of the 25-44 group were daily users. The proportion of 45 to 64-year-olds reached 80%, nearly double the earlier figure. Most notably, daily use among those aged 65 and over quadrupled to 48%, narrowing the gap between the oldest and youngest users considerably." }
];

/* ---------- مفردات وروابط ---------- */
const IELTS_LINKERS = ["however","moreover","furthermore","in addition","additionally","on the other hand","on the one hand","nevertheless","nonetheless","therefore","consequently","as a result","for example","for instance","such as","in contrast","by contrast","whereas","while","although","even though","despite","in spite of","firstly","secondly","finally","in conclusion","to sum up","overall","admittedly","that said","having said that","to be honest","personally","in my view","in my opinion","as far as i'm concerned","what's more","not only","on top of that","because of","due to","since","unless","otherwise","in other words","to some extent","generally speaking","as long as","in fact","actually","instead"];
const IELTS_ADV = ["significant","significantly","considerable","considerably","crucial","essential","substantial","substantially","inevitably","genuinely","particularly","remarkably","dramatically","enormous","enormously","incredibly","absolutely","definitely","fundamentally","beneficial","detrimental","drawback","drawbacks","advantage","perspective","phenomenon","tendency","tend","contribute","enhance","facilitate","acquire","undoubtedly","arguably","overwhelming","diverse","diversity","sustainable","accessible","affordable","consequently","implications","outweigh","rewarding","challenging","motivated","productivity","efficient","effectively","awareness","responsibility","opportunity","opportunities","approach","priority","influence","influential","impact","crucially","widespread","decline","emerge","evolve","perceive","encounter","maintain","obtain","initially","eventually","gradually","constantly","noticeably","thoroughly","immensely","breathtaking","stunning","unforgettable","memorable","exhausting","frustrating","overwhelmed","cautious","solidarity","empathy","commute","commuting","urban","rural","innovation","convenient","inconvenient","reliable","flexible","isolated","pursue","prioritise","prioritize","appreciate","acknowledge","emphasise","emphasize","demonstrate","illustrate","indicate","whereas","albeit","nevertheless","notably"];
const IELTS_VOCAB = [
  { t:"عبارات لكسب الوقت بشكل طبيعي (بدل umm)", ex:[["That's an interesting question.","سؤال مثير للاهتمام"],["Let me think about that for a second.","دعني أفكر لحظة"],["I've never really thought about it, but...","لم أفكر بذلك من قبل، لكن..."],["Well, it's hard to say, but...","صعب القول، لكن..."],["How can I put it?","كيف أعبر عن ذلك؟"]]},
  { t:"إبداء الرأي بمستويات مختلفة", ex:[["As far as I'm concerned, ...","بالنسبة لي..."],["I'm firmly convinced that...","أنا مقتنع تماماً بأن..."],["I'd argue that...","أستطيع القول بأن..."],["To some extent, I agree, but...","أوافق إلى حد ما، لكن..."],["I'm in two minds about it.","أنا متردد بشأن ذلك"]]},
  { t:"المقارنة والتباين", ex:[["On the one hand... on the other hand...","من جهة... ومن جهة أخرى..."],["Whereas in the past..., nowadays...","بينما في الماضي...، الآن..."],["Compared to my parents' generation, ...","مقارنة بجيل أهلي..."],["By contrast, ...","على النقيض..."]]},
  { t:"تراكيب Band 7+ في الكلام", ex:[["If I had more time, I would learn to play the piano.","الشرط الثاني"],["Had I known earlier, I would have applied.","الشرط الثالث المقلوب"],["What I like most about it is the atmosphere.","جملة الشبه-شق (Cleft)"],["It was only when I moved abroad that I realised...","التوكيد بـ It was... that"],["Not only is it cheaper, but it's also faster.","القلب بعد Not only"],["I've been meaning to try it for ages.","مضارع تام مستمر"]]},
  { t:"تعابير اصطلاحية طبيعية (Idioms)", ex:[["It's a piece of cake.","سهل جداً"],["I was over the moon.","كنت سعيداً جداً"],["It costs an arm and a leg.","غالٍ جداً"],["Once in a blue moon.","نادراً جداً"],["I'm up to my ears in work.","غارق بالعمل"],["It broke the ice.","كسر الحاجز"]]},
  { t:"Task 1: وصف الاتجاهات والأرقام", ex:[["rose sharply / increased dramatically","ارتفع بحدة"],["fell slightly / declined gradually","انخفض قليلاً / تدريجياً"],["remained stable / levelled off","بقي ثابتاً"],["reached a peak of","وصل إلى ذروة"],["nearly doubled / quadrupled","تضاعف تقريباً / أربعة أضعاف"],["accounted for a quarter of","شكّل ربع"]]}
];
const IELTS_CRITERIA = [
  ["Fluency & Coherence","الطلاقة والترابط","الكلام بدون توقف طويل أو تكرار، مع ترتيب الأفكار وربطها بكلمات مثل however, for example, that's why. لا يعني السرعة، بل الاستمرار بشكل طبيعي."],
  ["Lexical Resource","الثروة اللغوية","تنوع المفردات ودقتها: كلمات غير شائعة، تعابير (collocations)، إعادة الصياغة (paraphrase) عندما لا تعرف كلمة."],
  ["Grammatical Range & Accuracy","المدى والدقة القواعدية","استخدام جمل مركّبة متنوعة (شرط، relative clauses، مبني للمجهول، أزمنة تامة) بأقل أخطاء."],
  ["Pronunciation","اللفظ","وضوح الأصوات، النبر الصحيح للكلمات والجمل، التنغيم، والوصل. لا يُطلب لهجة بريطانية — المطلوب أن تكون مفهوماً بسهولة."]
];
