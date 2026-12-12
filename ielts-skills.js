/* =========================================================
   IELTS — دروس المهارات والاستراتيجيات + تدريبات، بنك أسئلة، مفردات بالموضوع، خطة دراسية
   أنواع تمارين إضافية: dict {say,a} (إملاء صوتي) | lmc {say,q,o,a} (استماع + اختيار)
   ========================================================= */
const IELTS_SKILLS = {
listening: [
  { id:"ls1", t:"Form completion: التهجئة والأرقام والتواريخ", body:`
<p>القسم الأول من Listening سهل نظرياً، لكن الطلاب العرب يخسرون فيه نقاطاً سهلة بسبب <b>التهجئة والأرقام</b>. أي خطأ إملائي = إجابة خاطئة!</p>
<ul><li><b>حروف تتشابه في السمع</b>: A /eɪ/ و E /iː/ و I /aɪ/ — G /dʒiː/ و J /dʒeɪ/ — B و V و P — M و N.</li>
<li><b>double</b>: «double S» = ss. وفي الأرقام: «double four» = 44.</li>
<li><b>oh</b> = صفر في أرقام الهواتف.</li>
<li><b>thirteen vs thirty</b>: النبر! thir<b>TEEN</b> (على الآخر) ↔ <b>THIR</b>ty (على الأول). نفس الشيء 14/40، 15/50...</li>
<li><b>التواريخ</b>: the fourteenth of July = 14 July / 14th July — كلها مقبولة.</li>
<li><b>المبالغ</b>: «twelve fifty» = 12.50. «a quarter to three» = 2:45.</li>
<li>⚠️ <b>اقرأ التعليمات</b>: NO MORE THAN TWO WORDS AND/OR A NUMBER. إذا كتبت 3 كلمات = خطأ.</li></ul>`,
    drill:[
      {t:"dict",say:"My surname is Gibbons. That's G, I, double B, O, N, S.",a:["gibbons"]},
      {t:"dict",say:"The postcode is B 15, 4 J W.",a:["b15 4jw","b154jw"]},
      {t:"dict",say:"It costs thirteen pounds fifty.",a:["13.50","£13.50","13.5"]},
      {t:"dict",say:"The course starts on the fourteenth of July.",a:["14 july","14th july","july 14","july 14th","14th of july"]},
      {t:"dict",say:"My mobile number is oh seven nine double four, three one six, two eight two.",a:["07944316282","07944 316282","07944 316 282"]},
      {t:"dict",say:"The train leaves at a quarter to three.",a:["2:45","2.45","02:45"]},
      {t:"dict",say:"We need forty chairs, not fourteen.",a:["40","forty"]},
      {t:"dict",say:"The hotel is on Vesey Street. V, E, S, E, Y.",a:["vesey","vesey street"]}
    ]},
  { id:"ls2", t:"Distractors: فخاخ تغيير الرأي", body:`
<p>الممتحن يضع <b>فخاخاً مقصودة</b>: يذكر إجابة ثم يغيّرها. الطالب المتسرع يكتب الأولى ويخسر.</p>
<p>انتبه لهذه الكلمات — <b>الإجابة الصحيحة تأتي بعدها غالباً</b>:</p>
<ul><li>Actually... / Sorry, I mean... / No, wait...</li><li>It <b>used to be</b>... but now...</li><li>I <b>was going to</b>... but...</li><li>Originally... / At first... / Then we decided...</li><li>That's full / not available, I'm afraid.</li></ul>
<p>🔑 <b>القاعدة</b>: لا تكتب أول شيء تسمعه. انتظر حتى ينتقل المتكلم للسؤال التالي.</p>`,
    drill:[
      {t:"lmc",say:"I'd like to book for Tuesday. Oh, actually, Tuesday's no good for me. Let's make it Thursday.",q:"Which day is booked?",o:["Tuesday","Thursday","Wednesday"],a:1},
      {t:"lmc",say:"The meeting used to be in room twelve, but it's been moved to room twenty because of the building work.",q:"Where is the meeting now?",o:["room 12","room 20","room 2"],a:1},
      {t:"lmc",say:"I was going to take the bus, but my brother offered to drive me, so I accepted.",q:"How will the speaker travel?",o:["by bus","by car","on foot"],a:1},
      {t:"lmc",say:"The tickets are eighteen pounds. Sorry, that's the old price. They're twenty-two now.",q:"How much are the tickets?",o:["£18","£20","£22"],a:2},
      {t:"lmc",say:"We had planned to hold the party in the garden, but with this weather we'll use the hall instead.",q:"Where will the party be?",o:["in the garden","in the hall","in a restaurant"],a:1}
    ]},
  { id:"ls3", t:"Maps & plans: لغة الاتجاهات", body:`
<p>أسئلة الخريطة تخيف الطلاب، لكنها تعتمد على <b>مفردات محددة</b>. احفظها:</p>
<ul><li><b>opposite</b> مقابل — <b>next to / beside / adjacent to</b> بجانب — <b>between</b> بين</li>
<li><b>at the far end of</b> في آخر — <b>in the corner</b> في الزاوية — <b>beyond / past</b> بعد/تجاوز</li>
<li><b>on your left/right</b> — <b>straight ahead</b> مباشرة أمامك — <b>alongside</b> بمحاذاة</li>
<li><b>north/south-east</b>... — <b>clockwise</b> مع عقارب الساعة</li></ul>
<p>🔑 قبل التشغيل: حدد <b>نقطة البداية</b> (You are here / entrance) واتجاه الشمال. تتبّع بإصبعك وأنت تسمع.</p>`,
    drill:[
      {t:"lmc",say:"As you enter, the reception desk is straight ahead, and the lifts are just to the left of it.",q:"Where are the lifts?",o:["to the left of reception","opposite reception","behind reception"],a:0},
      {t:"lmc",say:"The library is at the far end of the corridor, opposite the computer room.",q:"Where is the library?",o:["next to the computer room","at the end of the corridor","at the entrance"],a:1},
      {t:"lmc",say:"Walk past the fountain and the café is the first building on your right.",q:"Where is the café?",o:["before the fountain","after the fountain, on the right","on the left of the fountain"],a:1},
      {t:"mc",q:"'adjacent to' means",o:["far from","next to","opposite"],a:1},
      {t:"mc",q:"'beyond the bridge' means",o:["on the other side of the bridge","under the bridge","before the bridge"],a:0}
    ]},
  { id:"ls4", t:"Multiple choice & matching: استراتيجية", body:`
<ol><li>في الثواني المتاحة قبل التسجيل <b>اقرأ السؤال وضع خطاً تحت الكلمات المفتاحية</b>.</li>
<li><b>كل الخيارات غالباً تُذكر</b> في التسجيل! الصحيح هو الذي يجيب عن السؤال بالضبط.</li>
<li>الكلام <b>لن يستخدم نفس كلمات الخيار</b> بل مرادفات (paraphrase): cheap = inexpensive / doesn't cost much.</li>
<li>في Matching: الأسئلة بالترتيب، لكن الخيارات (A–E) لا. اكتب الحرف فقط.</li>
<li>إذا فاتك سؤال، <b>انتقل فوراً للتالي</b> ولا تفقد الذي بعده.</li></ol>`,
    drill:[
      {t:"mc",q:"Which phrase is a paraphrase of 'too expensive'?",o:["It's beyond our budget","It's quite cheap","It's free of charge"],a:0},
      {t:"mc",q:"Which phrase is a paraphrase of 'not reliable'?",o:["You can't always depend on it","It's very accurate","It's brand new"],a:0},
      {t:"lmc",say:"Some people go there for the food, and the views are lovely, but what most visitors come for is the history.",q:"Why do most visitors go there?",o:["the food","the views","the history"],a:2}
    ]}
],
reading: [
  { id:"rs1", t:"إدارة الوقت والقراءة السريعة", body:`
<p>Academic Reading = <b>60 دقيقة، 3 نصوص، 40 سؤال</b>، ولا يوجد وقت إضافي لنقل الإجابات!</p>
<ul><li><b>17–18–25</b>: خذ 17 دقيقة للنص الأول (الأسهل)، 18 للثاني، 25 للثالث (الأصعب).</li>
<li><b>Skimming</b> (دقيقتان): اقرأ العنوان + أول جملة من كل فقرة لتعرف الفكرة العامة.</li>
<li><b>Scanning</b>: للبحث عن اسم/رقم/تاريخ — عيناك تبحث عن الكلمة فقط دون قراءة كل شيء.</li>
<li><b>لا تقرأ النص كله بالتفصيل أولاً!</b> اقرأ الأسئلة ثم ارجع للنص.</li>
<li>الأسئلة غالباً <b>بترتيب النص</b> (عدا matching headings و matching information).</li>
<li>سؤال صعب؟ خمّن وانتقل. <b>لا تترك إجابة فارغة</b> — لا خصم على الخطأ.</li></ul>`, drill:[] },
  { id:"rs2", t:"TRUE / FALSE / NOT GIVEN — الأصعب على العرب", body:`
<ul><li><b>TRUE</b>: النص يقول <b>نفس المعنى</b> (بكلمات أخرى غالباً).</li>
<li><b>FALSE</b>: النص يقول <b>العكس</b> أو معلومة تتناقض مع الجملة.</li>
<li><b>NOT GIVEN</b>: النص <b>لا يذكر</b> هذه المعلومة إطلاقاً — لا يمكنك تأكيدها ولا نفيها.</li></ul>
<p>⚠️ <b>الفخ الأكبر</b>: استخدام معلوماتك العامة. السؤال عن <b>النص فقط</b>.<br>⚠️ انتبه للكلمات المطلقة: <b>always, all, never, only, most</b> — كلمة واحدة تحول TRUE إلى FALSE.<br>(YES/NO/NOT GIVEN نفس الفكرة لكن عن <b>رأي الكاتب</b>.)</p>
<div class="passage mini" dir="ltr">The Euphrates is the longest river in Western Asia. It rises in Turkey and flows through Syria and Iraq before joining the Tigris. Several dams have been built on the river, mainly to generate electricity and to supply water for agriculture. Deir ez-Zor is one of the largest Syrian cities on its banks.</div>`,
    drill:[
      {t:"sel",q:"1. The Euphrates begins in Turkey.",o:["TRUE","FALSE","NOT GIVEN"],a:0,e:"rises in Turkey = begins."},
      {t:"sel",q:"2. The Euphrates flows into the Mediterranean.",o:["TRUE","FALSE","NOT GIVEN"],a:1,e:"النص: joins the Tigris."},
      {t:"sel",q:"3. All the dams were built to produce electricity.",o:["TRUE","FALSE","NOT GIVEN"],a:1,e:"mainly ... and agriculture — ليس all."},
      {t:"sel",q:"4. The river is important for farming.",o:["TRUE","FALSE","NOT GIVEN"],a:0,e:"water for agriculture."},
      {t:"sel",q:"5. Deir ez-Zor is the largest city in Syria.",o:["TRUE","FALSE","NOT GIVEN"],a:2,e:"النص يقول one of the largest on its banks فقط."},
      {t:"sel",q:"6. The first dam on the river was built in 1973.",o:["TRUE","FALSE","NOT GIVEN"],a:2,e:"لا ذكر لتاريخ."}
    ]},
  { id:"rs3", t:"Matching Headings", body:`
<ol><li><b>ابدأ بهذا السؤال</b> إن وُجد — يعطيك فهماً للنص كله.</li>
<li>اقرأ قائمة العناوين وضع خطاً تحت الكلمات المهمة.</li>
<li>لكل فقرة: اقرأ <b>أول جملتين وآخر جملة</b> — الفكرة الرئيسية غالباً هناك.</li>
<li>اختر العنوان الذي يلخص <b>الفقرة كلها</b>، وليس تفصيلاً صغيراً فيها.</li>
<li>⚠️ الفخ: عنوان فيه <b>كلمة موجودة حرفياً</b> في الفقرة غالباً خاطئ!</li>
<li>عناوين أكثر من الفقرات — بعضها لن يُستخدم.</li></ol>`,
    drill:[
      {t:"mc",q:"Paragraph: 'Many people believe that bilingual children get confused. However, recent research shows they actually perform better at tasks requiring attention and flexibility.' Best heading?",o:["Confused children","Advantages of growing up with two languages","How to teach children a language"],a:1,e:"الفكرة الرئيسية بعد However."},
      {t:"mc",q:"Paragraph: 'The scheme was expensive. Each bicycle cost the city over a thousand euros, and maintenance added millions every year. Critics questioned whether the money could have been better spent.' Best heading?",o:["The popularity of bicycles","The financial cost of the scheme","How bicycles are maintained"],a:1}
    ]},
  { id:"rs4", t:"التعرف على إعادة الصياغة (Paraphrase)", body:`
<p>IELTS Reading هو في الحقيقة <b>اختبار مرادفات</b>. السؤال نادراً ما يستخدم نفس كلمات النص. درّب عينك:</p>
<ul><li>increase → rise / grow / go up — decrease → fall / decline / drop</li>
<li>important → significant / crucial / key — difficult → challenging / demanding</li>
<li>people → individuals / the public / citizens — children → youngsters / minors</li>
<li>because of → due to / owing to / as a result of</li></ul>`,
    drill:[
      {t:"mc",q:"'The population has declined steadily.' means",o:["The number of people has gone down gradually.","The population has grown fast.","The population stayed the same."],a:0},
      {t:"mc",q:"'This is a crucial factor.' means",o:["This is a very important factor.","This is a minor factor.","This factor is unknown."],a:0},
      {t:"mc",q:"'Owing to heavy rain, the match was postponed.' means",o:["The match happened in the rain.","The match was delayed because of the rain.","The rain stopped the match permanently."],a:1},
      {t:"mc",q:"'Few residents were aware of the plan.' means",o:["Most residents knew about the plan.","Only a small number of residents knew about the plan.","No residents liked the plan."],a:1},
      {t:"mc",q:"'The scheme proved to be a failure.' means",o:["The plan did not succeed.","The plan was tested.","The plan was popular."],a:0}
    ]}
],
writing: [
  { id:"ws1", t:"Task 2: أنواع المقالات وهيكل كل نوع", body:`
<table><tr><th>النوع</th><th>صيغة السؤال</th><th>الهيكل</th></tr>
<tr><td>Opinion</td><td>To what extent do you agree or disagree?</td><td>مقدمة + رأي ← سبب 1 ← سبب 2 ← خاتمة</td></tr>
<tr><td>Discussion</td><td>Discuss both views and give your opinion.</td><td>مقدمة ← الرأي الأول ← الرأي الثاني ← خاتمة برأيك</td></tr>
<tr><td>Problem/Solution</td><td>What are the causes/problems? What solutions...?</td><td>مقدمة ← الأسباب ← الحلول ← خاتمة</td></tr>
<tr><td>Advantages/Disadvantages</td><td>Do the advantages outweigh the disadvantages?</td><td>مقدمة + حكم ← مزايا ← عيوب ← خاتمة</td></tr>
<tr><td>Two-part question</td><td>Why is this happening? Is it positive?</td><td>مقدمة ← إجابة السؤال 1 ← إجابة السؤال 2 ← خاتمة</td></tr></table>
<p>🔑 <b>4 فقرات، 260–290 كلمة، 40 دقيقة</b>: 5 دقائق تخطيط، 30 كتابة، 5 مراجعة.<br>⚠️ <b>أجب عن كل أجزاء السؤال</b> — هذا وحده قد يحدد إذا كانت درجتك 5 أو 7 في Task Response.</p>`, drill:[
      {t:"mc",q:"'Some people think X, while others believe Y. Discuss both views and give your own opinion.' Type?",o:["Opinion","Discussion","Problem/Solution"],a:1},
      {t:"mc",q:"'Obesity is increasing in many countries. What are the causes and what can be done?' Type?",o:["Advantages/Disadvantages","Problem/Solution","Opinion"],a:1},
      {t:"mc",q:"In an opinion essay, where should your opinion first appear?",o:["Only in the conclusion","In the introduction","In the second body paragraph"],a:1}
    ]},
  { id:"ws2", t:"المقدمة: إعادة الصياغة + الأطروحة", body:`
<p>المقدمة = جملتان فقط (40–50 كلمة):</p>
<ol><li><b>Paraphrase</b> للسؤال (لا تنسخه!): غيّر الكلمات والترتيب.</li>
<li><b>Thesis</b>: رأيك أو ما ستناقشه بوضوح.</li></ol>
<p><b>السؤال:</b> Many people believe that children should learn a foreign language at primary school.<br><b>مقدمة ممتازة:</b> It is often argued that young pupils should begin studying a second language in their early school years. I completely agree with this view, as early learning brings both linguistic and cognitive benefits.</p>
<p>تقنيات إعادة الصياغة: مرادفات (children → young pupils)، تغيير نوع الكلمة (believe → belief)، مبني للمجهول، تغيير الترتيب.</p>`, drill:[
      {t:"mc",q:"Best paraphrase of: 'Many people work long hours.'",o:["Many people work long hours.","A large number of individuals spend extended periods at work.","People work."],a:1},
      {t:"mc",q:"Best paraphrase of: 'Governments should spend more money on public transport.'",o:["Greater public investment should be made in buses and trains.","Governments spend money.","Public transport is expensive."],a:0},
      {t:"mc",q:"Which is a clear thesis for an opinion essay?",o:["There are many opinions about this topic.","I strongly believe that the advantages of this trend outweigh its drawbacks.","This essay will talk about something."],a:1}
    ]},
  { id:"ws3", t:"فقرة الجسم: طريقة PEEL", body:`
<p>كل فقرة جسم (90–110 كلمة) = <b>فكرة رئيسية واحدة مطوّرة جيداً</b>:</p>
<ul><li><b>P</b>oint: جملة الموضوع — The main advantage of remote work is the time saved on commuting.</li>
<li><b>E</b>xplain: اشرح لماذا/كيف — Employees who previously spent two hours travelling can use this time to rest or study.</li>
<li><b>E</b>xample: مثال محدد — For instance, a recent survey found that remote workers sleep more on average.</li>
<li><b>L</b>ink: النتيجة/الربط بالسؤال — As a result, they are often more productive and satisfied.</li></ul>
<p>⚠️ خطأ شائع: ذكر 4 أفكار في فقرة واحدة دون تطوير أي منها. <b>فكرتان مطوّرتان أفضل من خمس سطحية.</b></p>`, drill:[
      {t:"mc",q:"Which sentence is the best topic sentence?",o:["For example, my friend works from home.","One major benefit of public libraries is that they provide free access to knowledge.","This is very good."],a:1},
      {t:"mc",q:"What should come after the Point?",o:["An explanation","The conclusion","A new unrelated idea"],a:0}
    ]},
  { id:"ws4", t:"Task 1: الـ Overview ولغة الأرقام", body:`
<p><b>Task 1 Academic</b> = 150+ كلمة، 20 دقيقة. الهيكل: مقدمة (إعادة صياغة) ← <b>Overview</b> ← فقرتا تفاصيل.</p>
<p>🔑 <b>بدون Overview لن تحصل على أكثر من 5 في Task Achievement!</b> الـ Overview = أهم اتجاهين أو ثلاثة <b>بدون أرقام</b>: Overall, X increased while Y declined, and Z remained the highest throughout.</p>
<table><tr><th>ارتفع</th><th>انخفض</th><th>ثبات</th><th>درجة التغيير</th></tr>
<tr><td>rose, increased, grew, climbed, soared</td><td>fell, declined, dropped, decreased, plummeted</td><td>remained stable, levelled off, plateaued</td><td>sharply, dramatically, significantly, steadily, gradually, slightly</td></tr></table>
<p>الأسماء: a sharp <b>rise</b> in..., a gradual <b>decline</b> in... | التقريب: just over, nearly, approximately, roughly | الكسور: a quarter, a third, half, the majority.</p>
<p>⚠️ لا رأي شخصي ولا أسباب في Task 1 — صف فقط ما تراه.</p>`, drill:[
      {t:"gap",q:"Sales rose ___ (بسرعة كبيرة) from 10 to 90 units. (one word)",a:["sharply","dramatically","significantly","rapidly"]},
      {t:"gap",q:"There was a gradual ___ (انخفاض) in unemployment.",a:["decline","decrease","fall","drop"]},
      {t:"mc",q:"Which is a good overview sentence?",o:["In 2010, the figure was 45%.","Overall, internet use rose in all age groups, with the oldest showing the greatest growth.","I think the internet is useful."],a:1},
      {t:"mc",q:"25% =",o:["a third","a quarter","half"],a:1},
      {t:"mc",q:"After rising, the figure ___ at around 60%.",o:["levelled off","soared","plummeted"],a:0}
    ]},
  { id:"ws5", t:"Task 1: العمليات (Process) والخرائط (Maps)", body:`
<p><b>Process</b>: استخدم <b>المبني للمجهول</b> وأدوات التسلسل: First, / Next, / After that, / Once..., / Finally,.<br>Overview: عدد المراحل + البداية والنهاية: Overall, there are six stages in the process, beginning with... and ending with...</p>
<p><b>Maps</b> (قبل/بعد): was demolished, was replaced by, was converted into, was extended, a new road was constructed. والأماكن: to the north of, adjacent to.</p>`, drill:[
      {t:"gap",q:"First, the beans ___ (pick) by hand.",a:["are picked"]},
      {t:"gap",q:"The old factory ___ (demolish) and replaced by flats.",a:["was demolished"]},
      {t:"mc",q:"Best sequencer to start the last stage:",o:["Firstly,","Finally,","For example,"],a:1}
    ]},
  { id:"ws6", t:"أخطاء تحدّ من درجتك + قائمة فحص قبل التسليم", body:`
<ol><li>عدد كلمات أقل من المطلوب (خصم مباشر).</li><li>نسخ السؤال حرفياً في المقدمة (لا تُحسب هذه الكلمات).</li><li>عدم الإجابة عن كل أجزاء السؤال.</li><li>اختصارات (don't, it's) ولغة عامية (kids, a lot of, stuff).</li><li>تكرار نفس الكلمة (people, important, problem) — استعمل مرادفات.</li><li>أدوات ربط بكثرة وبشكل ميكانيكي (Firstly... Secondly... Thirdly... في كل فقرة).</li><li>جمل طويلة جداً بدون علامات ترقيم، أو قصيرة كلها.</li><li>أخطاء العرب: حذف is، تكرار الضمير، the مع العام (راجع درس القواعد).</li></ol>
<p>✅ <b>آخر 3–5 دقائق</b>: افحص s للغائب، الأزمنة، أدوات التعريف، الجمع، التهجئة.</p>`, drill:[
      {t:"fix",q:"In my opinion, the kids don't have enough time to play.",a:["in my opinion children do not have enough time to play","in my view children do not have enough time to play"],e:"رسمي بدون اختصارات."},
      {t:"fix",q:"The technology it has many advantage.",a:["technology has many advantages"],e:"بدون the، بدون it، advantages."}
    ]}
],
speaking: [
  { id:"ss1", t:"Part 1: لا تجب بكلمة واحدة (A-R-E)", body:`
<p>Part 1 (4–5 دقائق) أسئلة شخصية بسيطة. الخطأ الأكبر: الإجابة القصيرة جداً (Yes, I do.) أو الطويلة جداً (دقيقتان).</p>
<p>🔑 <b>A-R-E</b> = <b>A</b>nswer (أجب مباشرة) + <b>R</b>eason (لماذا) + <b>E</b>xample/Extra (مثال أو تفصيل). <b>2–3 جمل، 15–25 ثانية.</b></p>
<p><b>Do you like cooking?</b><br>❌ Yes, I like.<br>✅ Yes, I really enjoy it, <b>especially</b> at weekends when I have more time. <b>For example,</b> last Friday I cooked a traditional dish from Deir ez-Zor for my German friends, and they loved it.</p>
<p>بدايات طبيعية: Yes, definitely... / Not really, to be honest... / It depends... / I'd say...</p>`,
    ex:[["Yes, definitely. I've always loved reading, especially novels, because they help me relax after work.","A-R-E"],["Not really, to be honest. I find it a bit boring, although I do watch the big matches with friends.","رفض مهذب + تفصيل"],["It depends on my mood. On weekdays I prefer staying in, but at weekends I like going out.","It depends"]]},
  { id:"ss2", t:"Part 2: خطة الدقيقة الواحدة", body:`
<p>لديك دقيقة للتحضير ودقيقتان للكلام. <b>اكتب كلمات مفتاحية فقط</b> لكل نقطة في البطاقة + نقطة إضافية.</p>
<p>🔑 <b>الهيكل الآمن</b>:<br>1. مقدمة (10 ث): I'd like to talk about...<br>2. نقاط البطاقة بالترتيب مع تفاصيل حسية (ماذا رأيت، سمعت، شعرت).<br>3. قصة قصيرة أو موقف محدد (يرفع Fluency و Grammar بالأزمنة الماضية).<br>4. الشعور/السبب (الجزء and explain why) — أطول جزء.<br>5. خاتمة (10 ث): All in all... / That's why it's so special to me.</p>
<p>⚠️ إذا انتهيت قبل دقيقتين: أضف <b>مقارنة</b> (Before that...), <b>مستقبل</b> (In the future I hope...), أو <b>تفصيلاً حسياً</b>.</p>`,
    ex:[["I'd like to talk about a place that means a lot to me, which is the riverside in Deir ez-Zor.","بداية قوية"],["What made it so memorable was the feeling of being surrounded by family.","Cleft sentence"],["All in all, it's an experience I'll never forget.","خاتمة"]]},
  { id:"ss3", t:"Part 3: النقاش والتجريد", body:`
<p>أسئلة عامة عن المجتمع (لا عنك شخصياً). الممتحن يختبر قدرتك على <b>الرأي والتبرير والمقارنة والتوقع</b>.</p>
<p>🔑 <b>O-R-E-O</b>: <b>O</b>pinion ← <b>R</b>eason ← <b>E</b>xample ← <b>O</b>utcome/Other view. 4–5 جمل، 40–60 ثانية.</p>
<ul><li><b>التعميم</b>: Generally speaking, ... / In most cases, ... / People tend to...</li>
<li><b>الماضي والحاضر</b>: In the past, ... whereas nowadays ...</li>
<li><b>التوقع</b>: I suspect that... / It's likely that... / In the future, we might see...</li>
<li><b>الرأي الآخر</b>: Having said that, ... / On the other hand, some would argue...</li>
<li><b>شراء الوقت</b>: That's a complex question... / I've never thought about it, but...</li></ul>`,
    ex:[["Generally speaking, young people tend to rely more on technology than older generations.","تعميم"],["In the past, families used to eat together every evening, whereas nowadays everyone has a different schedule.","ماضٍ/حاضر"],["I suspect that in the future more people will work from home.","توقع"],["Having said that, some people would argue that this isn't necessarily a bad thing.","الرأي الآخر"]]},
  { id:"ss4", t:"الطلاقة واللفظ: حيل الممتحَنين المحترفين", body:`
<ul><li><b>لا تحفظ إجابات</b>: الممتحن مدرّب على كشفها ويغيّر السؤال.</li>
<li><b>بدل الصمت أو umm</b>: Let me think... / That's an interesting question... / How can I put it...</li>
<li><b>تصحيح ذاتي طبيعي مقبول</b>: I went — I mean, I've been there twice.</li>
<li><b>Chunking</b>: تكلم بمجموعات كلمات (I'd like to / talk about / my hometown) مع وقفات قصيرة طبيعية، لا كلمة كلمة.</li>
<li><b>النبر</b>: شدّد على كلمات المعنى، أضعف the/of/to. هذا يجعلك تبدو طليقاً أكثر من السرعة.</li>
<li><b>لا تطلب تفسير كلمات في Part 1</b>، لكن مسموح: Could you repeat the question, please?</li>
<li><b>Pronunciation 25%</b>: لا تحتاج لهجة بريطانية. الوضوح + النبر + التنغيم. تدرّب في «مختبر اللفظ».</li></ul>`,
    ex:[["That's an interesting question. Let me think about it for a second.","كسب الوقت"],["Could you repeat the question, please?","طلب إعادة"],["I'd like to talk about my hometown, Deir ez-Zor.","Chunking"]]}
]};

/* ---------- بنك أسئلة Speaking (لامتحانات عشوائية لا نهائية) ---------- */
const SPEAK_P1 = [
  ["Hometown",["Where is your hometown?","What is your hometown famous for?","Would you like to live there in the future?","What do people usually do there in their free time?"]],
  ["Work",["What do you do?","What do you like most about your job?","Is it a popular job in your country?","What would you change about your job?"]],
  ["Studies",["What are you studying?","Why did you choose that subject?","What do you find difficult about it?","What do you plan to do after you finish?"]],
  ["Home",["Do you live in a house or a flat?","Which room do you spend most time in?","What would you like to change about your home?","Do you plan to live there for a long time?"]],
  ["Family",["Do you have a large family?","Who are you closest to in your family?","How often do you see your relatives?","What do you usually do together?"]],
  ["Food",["What's your favourite food?","Do you prefer eating at home or eating out?","Is there any food you didn't like as a child?","Do you think people eat healthier now than in the past?"]],
  ["Weather",["What's the weather like where you live?","What's your favourite season?","Does the weather affect your mood?","Do you check the weather forecast often?"]],
  ["Reading",["Do you like reading?","What kind of books do you read?","Do you prefer paper books or e-books?","Did you read a lot as a child?"]],
  ["Music",["What kind of music do you like?","Do you play any instrument?","When do you usually listen to music?","Has your taste in music changed?"]],
  ["Sport",["Do you play any sports?","What sports are popular in your country?","Did you do sport at school?","Do you prefer watching or playing sport?"]],
  ["Travel",["Do you like travelling?","Where did you go on your last holiday?","Do you prefer travelling alone or with others?","Where would you like to travel in the future?"]],
  ["Shopping",["Do you enjoy shopping?","Do you prefer shopping online or in stores?","What was the last thing you bought?","Do you think people buy too many things?"]],
  ["Technology",["How often do you use the internet?","What apps do you use most?","Could you live without your phone?","Has technology changed the way you study?"]],
  ["Social media",["Do you use social media?","What do you usually post?","Do you think people spend too much time on social media?","Has social media changed how you communicate?"]],
  ["Sleep",["How many hours do you usually sleep?","Do you take naps during the day?","What do you do if you can't sleep?","Do you think people sleep less these days?"]],
  ["Clothes",["What kind of clothes do you like to wear?","Do you wear different clothes at work and at home?","Is fashion important to you?","Do you buy clothes often?"]],
  ["Transport",["How do you usually get to work or school?","Is public transport good in your city?","Do you like driving?","How will transport change in the future?"]],
  ["Neighbours",["Do you know your neighbours well?","How often do you talk to them?","Are neighbours important in your culture?","Have you ever helped a neighbour?"]],
  ["Languages",["How many languages do you speak?","Why are you learning English?","What's the most difficult part of learning a language?","Would you like to learn another language?"]],
  ["Weekends",["What do you usually do at weekends?","What did you do last weekend?","Do you prefer busy or relaxing weekends?","Are weekends different now from when you were a child?"]]
];
const SPEAK_CARDS = [
  {card:"Describe a teacher who influenced you.",b:["who this teacher was","what subject they taught","what they did that was special","and explain how they influenced you"],p3:["What makes a good teacher?","Is teaching a respected job in your country?","Will online learning replace teachers?","Should teachers be paid more?"]},
  {card:"Describe a festival or celebration in your country.",b:["what it is","when it happens","what people do","and explain why it is important"],p3:["Why are traditional festivals important?","Are festivals becoming too commercial?","How have celebrations changed over time?","Should children learn about other cultures' festivals?"]},
  {card:"Describe a book that you enjoyed reading.",b:["what the book was","when you read it","what it was about","and explain why you enjoyed it"],p3:["Why do some people prefer films to books?","Should schools make children read more?","How will reading habits change in the future?","Is it important to read the news?"]},
  {card:"Describe a difficult decision you made.",b:["what the decision was","when you made it","why it was difficult","and explain how you felt afterwards"],p3:["Do young people make decisions differently from older people?","Should parents make decisions for their children?","Why do some people find it hard to make decisions?","Are people today given too many choices?"]},
  {card:"Describe a time you learned something new outside school.",b:["what you learned","where and when","how you learned it","and explain why it was useful"],p3:["Is it better to learn in a classroom or by yourself?","What skills should adults keep learning?","Do employers value experience more than qualifications?","How has the internet changed learning?"]},
  {card:"Describe a river, lake or sea you have visited.",b:["where it is","when you went there","what you did there","and explain how you felt about it"],p3:["Why do people like living near water?","How can we reduce water pollution?","Should access to beaches and rivers be free?","How important is water to a country's economy?"]},
  {card:"Describe a traditional dish from your country.",b:["what it is","how it is made","when people eat it","and explain why you like it"],p3:["Why is fast food so popular?","Should schools teach cooking?","Are traditional dishes disappearing?","How does food reflect culture?"]},
  {card:"Describe a goal you hope to achieve.",b:["what the goal is","why you chose it","what you are doing to achieve it","and explain how you will feel when you achieve it"],p3:["Is it important to set goals?","Do people today have more pressure to succeed?","Should success be measured by money?","What goals do young people have in your country?"]},
  {card:"Describe a useful website or app.",b:["what it is","how you found it","what you use it for","and explain why it is useful"],p3:["Is technology making people lazy?","Should children have smartphones?","What are the risks of using the internet?","How will technology affect jobs?"]},
  {card:"Describe a time you were very busy.",b:["when it was","what you had to do","how you managed","and explain how you felt"],p3:["Why are people so busy nowadays?","How can people manage stress?","Is work-life balance better now than in the past?","Should companies limit working hours?"]},
  {card:"Describe an old person you respect.",b:["who the person is","how you know them","what they are like","and explain why you respect them"],p3:["What can young people learn from the elderly?","How are old people treated in your country?","Should old people live with their families?","What problems do ageing populations cause?"]},
  {card:"Describe a piece of good news you received.",b:["what the news was","how you received it","who gave it to you","and explain how you felt"],p3:["Why do news reports focus on bad news?","How do most people get news today?","Can we trust news on social media?","Should children watch the news?"]},
  {card:"Describe a park or garden you like.",b:["where it is","what it looks like","what people do there","and explain why you like it"],p3:["Why are green spaces important in cities?","Should governments build more parks?","Do children spend enough time outdoors?","How can cities be made greener?"]},
  {card:"Describe a time you helped a friend.",b:["who the friend was","what the problem was","how you helped","and explain how you felt"],p3:["What makes a good friend?","Is it easier to make friends now or in the past?","Can online friends be real friends?","Why do some friendships end?"]},
  {card:"Describe a journey that took longer than expected.",b:["where you were going","why it took longer","what you did during the delay","and explain how you felt"],p3:["How can traffic problems be solved?","Is air travel too cheap?","Will people travel less in the future?","What are the benefits of public transport?"]},
  {card:"Describe a skill you would like to learn.",b:["what the skill is","why you want to learn it","how you would learn it","and explain how it would help you"],p3:["What skills are most important for the future?","Should schools teach practical skills?","Is it harder to learn new skills as you get older?","Do people value handmade things?"]}
];

/* ---------- بنك مواضيع Writing Task 2 ---------- */
const WRITE_BANK = [
  ["Education","Opinion","Some people believe that schools should focus on academic subjects, while practical skills should be learned at home. To what extent do you agree or disagree?"],
  ["Education","Discussion","Some people think university students should study whatever they like, while others believe they should only study subjects useful for the future, such as science and technology. Discuss both views and give your opinion."],
  ["Technology","Adv/Dis","Many people now use social media to keep in touch with friends. Do the advantages of this outweigh the disadvantages?"],
  ["Technology","Two-part","Children today spend more time on computers than playing outside. Why is this happening? Is it a positive or negative development?"],
  ["Environment","Problem/Solution","Pollution of rivers and seas is increasing in many parts of the world. What are the causes of this problem, and what can be done to solve it?"],
  ["Environment","Opinion","Individuals can do little to improve the environment; only governments and large companies can make a real difference. To what extent do you agree or disagree?"],
  ["Health","Problem/Solution","Obesity rates are rising in many countries. What are the causes, and what measures could be taken to address this problem?"],
  ["Health","Opinion","Governments should make healthcare free for all citizens. To what extent do you agree or disagree?"],
  ["Work","Discussion","Some people prefer to work for a large company, while others prefer a small business. Discuss both views and give your own opinion."],
  ["Work","Two-part","In many countries, people are retiring later than in the past. Why is this happening? Is it a good or bad thing?"],
  ["Society","Adv/Dis","More and more young people are moving from rural areas to big cities. Do the advantages outweigh the disadvantages?"],
  ["Society","Opinion","Older people should be respected and cared for by their families rather than by the state. To what extent do you agree or disagree?"],
  ["Culture","Discussion","Some think that museums should be free, while others believe visitors should pay. Discuss both views and give your opinion."],
  ["Culture","Opinion","Protecting historical buildings and sites is a waste of money in poorer countries. To what extent do you agree or disagree?"],
  ["Crime","Problem/Solution","Crime among young people is increasing in some countries. What are the causes, and how can this problem be solved?"],
  ["Travel","Adv/Dis","International tourism has become a huge industry. Do the benefits outweigh the problems?"],
  ["Media","Opinion","News media have too much influence on people's opinions. To what extent do you agree or disagree?"],
  ["Language","Two-part","English is becoming the dominant language of the world. Why is this happening? Is it a positive or negative development?"],
  ["Family","Discussion","Some people believe children should start school as early as possible, while others think they should wait until they are older. Discuss both views and give your opinion."],
  ["Transport","Opinion","Cars should be banned from city centres. To what extent do you agree or disagree?"]
];

/* ---------- مهام Task 1 إضافية مع نماذج ---------- */
IELTS_WRITING.push(
  { id:"w6", task:1, kind:"Task 1 — Line Graph", min:150, time:20,
    prompt:"The graph below shows the number of visitors (in thousands) to three museums in a city between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    line:{ labels:["2000","2005","2010","2015","2020"], series:[["History Museum",[120,150,190,240,260]],["Art Gallery",[200,180,160,150,140]],["Science Centre",[60,90,150,170,90]]], max:300 },
    plan:"<b>المقدمة</b> ← <b>Overview</b>: الاتجاه العام لكل خط + أيهم الأعلى في النهاية ← <b>فقرة</b>: History و Art (اتجاهان متعاكسان) ← <b>فقرة</b>: Science (صعود ثم هبوط).",
    model:"The line graph illustrates how many people visited three museums in a city over a twenty-year period from 2000 to 2020.\n\nOverall, the number of visitors to the History Museum rose significantly, making it the most popular attraction by the end of the period, while the Art Gallery experienced a steady decline. The Science Centre saw considerable growth followed by a sharp fall.\n\nIn 2000, the Art Gallery attracted the most visitors, at 200,000, compared with 120,000 for the History Museum. Over the following two decades, however, these trends reversed. Visitor numbers at the History Museum climbed steadily to 260,000 in 2020, whereas the Art Gallery's figure fell gradually to 140,000.\n\nThe Science Centre, which had only 60,000 visitors in 2000, enjoyed rapid growth, reaching a peak of 170,000 in 2015. In the final five years, however, its popularity dropped dramatically, returning to 90,000 by 2020." },
  { id:"w7", task:1, kind:"Task 1 — Process", min:150, time:20,
    prompt:"The diagram below shows how olive oil is produced. Summarise the information by selecting and reporting the main features.",
    process:["Olives are harvested from trees","Leaves and twigs are removed","Olives are washed","Olives are crushed into a paste","Paste is mixed (malaxation) for 30–40 minutes","Oil is separated from water and solids","Oil is filtered","Oil is stored and bottled"],
    plan:"<b>المقدمة</b> ← <b>Overview</b>: عدد المراحل + من أين تبدأ وأين تنتهي ← <b>فقرة</b>: المراحل 1–4 ← <b>فقرة</b>: المراحل 5–8. استخدم المبني للمجهول + First / Next / After that / Finally.",
    model:"The diagram outlines the various stages involved in producing olive oil, from harvesting the fruit to bottling the final product.\n\nOverall, there are eight main steps in the process, which begins with the collection of olives from the trees and ends with the oil being stored and bottled.\n\nFirst, the olives are harvested, after which any leaves and twigs are removed. The fruit is then washed thoroughly to remove dirt. Next, the clean olives are crushed in order to produce a thick paste.\n\nAt the following stage, this paste is mixed slowly for approximately thirty to forty minutes, a process known as malaxation, which allows the oil droplets to combine. After that, the oil is separated from the water and solid material. Once it has been separated, the oil is filtered to remove any remaining particles. Finally, it is stored in containers and bottled, ready to be sold." },
  { id:"w8", task:1, kind:"Task 1 — Table", min:150, time:20,
    prompt:"The table below shows the average weekly hours spent on different activities by students in a university in 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    table:{ head:["Activity","First-year","Final-year"], rows:[["Lectures",15,10],["Self-study",8,20],["Part-time work",6,12],["Social media",14,8],["Sport",5,3]] },
    plan:"<b>المقدمة</b> ← <b>Overview</b>: الفرق الأبرز بين السنتين (الدراسة الذاتية والعمل تزيد، المحاضرات ووسائل التواصل تقل) ← فقرتا تفاصيل بالمقارنة.",
    model:"The table compares the average number of hours per week that first-year and final-year university students spent on five activities in 2023.\n\nOverall, final-year students devoted considerably more time to self-study and part-time work than first-year students, while they spent less time in lectures, on social media and doing sport.\n\nThe most striking difference concerns self-study. First-year students studied independently for eight hours a week, whereas final-year students spent twenty hours, two and a half times as much. Similarly, the time spent in part-time jobs doubled from six to twelve hours.\n\nBy contrast, first-year students attended fifteen hours of lectures weekly, compared with only ten for those in their final year. First-year students also spent fourteen hours on social media, almost twice the figure for final-year students (eight hours). Sport occupied the least time for both groups, at five and three hours respectively." }
);

/* ---------- مفردات IELTS حسب الموضوع ---------- */
const IELTS_TOPIC_VOCAB = [
  ["🎓 Education",[["compulsory education","تعليم إلزامي"],["tuition fees","رسوم دراسية"],["academic achievement","تحصيل أكاديمي"],["vocational training","تدريب مهني"],["critical thinking","التفكير النقدي"],["rote learning","الحفظ الصم"],["lifelong learning","التعلم مدى الحياة"],["to drop out","يترك الدراسة"]]],
  ["💻 Technology",[["cutting-edge","أحدث ما توصلت إليه التقنية"],["to be addicted to screens","مدمن شاشات"],["digital literacy","المهارات الرقمية"],["a double-edged sword","سلاح ذو حدين"],["privacy concerns","مخاوف الخصوصية"],["artificial intelligence","الذكاء الاصطناعي"],["to automate jobs","أتمتة الوظائف"],["to stay connected","البقاء على تواصل"]]],
  ["🌍 Environment",[["climate change","تغير المناخ"],["greenhouse gas emissions","انبعاثات غازات الدفيئة"],["renewable energy","الطاقة المتجددة"],["to reduce our carbon footprint","تقليل البصمة الكربونية"],["water scarcity","شح المياه"],["deforestation","إزالة الغابات"],["sustainable development","التنمية المستدامة"],["to raise awareness","رفع الوعي"]]],
  ["🏥 Health",[["a sedentary lifestyle","نمط حياة خامل"],["a balanced diet","نظام غذائي متوازن"],["obesity","السمنة"],["mental health","الصحة النفسية"],["preventive measures","إجراءات وقائية"],["life expectancy","متوسط العمر المتوقع"],["to be under pressure","تحت الضغط"],["access to healthcare","الوصول للرعاية الصحية"]]],
  ["💼 Work",[["work-life balance","التوازن بين العمل والحياة"],["job satisfaction","الرضا الوظيفي"],["remote working","العمل عن بعد"],["unemployment rate","معدل البطالة"],["to climb the career ladder","الترقي الوظيفي"],["job security","الأمان الوظيفي"],["a demanding job","وظيفة متطلبة"],["to gain experience","اكتساب الخبرة"]]],
  ["🏙 Cities & Society",[["urbanisation","التمدن/الهجرة للمدن"],["traffic congestion","الازدحام المروري"],["affordable housing","سكن بأسعار معقولة"],["public facilities","المرافق العامة"],["rural areas","المناطق الريفية"],["a sense of community","الإحساس بالمجتمع"],["cost of living","تكلفة المعيشة"],["social inequality","عدم المساواة الاجتماعية"]]],
  ["✈️ Travel & Culture",[["cultural heritage","التراث الثقافي"],["mass tourism","السياحة الجماعية"],["to broaden your horizons","توسيع آفاقك"],["off the beaten track","بعيداً عن الأماكن السياحية المعتادة"],["local customs","العادات المحلية"],["globalisation","العولمة"],["to preserve traditions","الحفاظ على التقاليد"],["breathtaking scenery","مناظر خلابة"]]],
  ["👨‍👩‍👧 Family & Relationships",[["extended family","العائلة الممتدة"],["to bring up children","تربية الأطفال"],["generation gap","فجوة الأجيال"],["role model","قدوة"],["to get on well with","يتفاهم مع"],["close-knit","مترابطة"],["peer pressure","ضغط الأقران"],["to look up to someone","يعتبره قدوة"]]],
  ["📰 Media",[["mainstream media","الإعلام السائد"],["fake news","الأخبار الكاذبة"],["to go viral","ينتشر بسرعة"],["freedom of speech","حرية التعبير"],["biased reporting","تغطية منحازة"],["the public","الجمهور"],["influencer","مؤثر"],["sensationalism","الإثارة الإعلامية"]]],
  ["⚖️ Crime & Government",[["law enforcement","تطبيق القانون"],["a deterrent","رادع"],["rehabilitation","إعادة التأهيل"],["to commit a crime","يرتكب جريمة"],["public spending","الإنفاق العام"],["to implement a policy","تطبيق سياسة"],["taxpayers' money","أموال دافعي الضرائب"],["strict regulations","أنظمة صارمة"]]]
];

/* ---------- البرنامج الدراسي (8 أسابيع) ---------- */
const IELTS_PLAN = [
  { w:1, t:"الأساس: القواعد الأساسية + فهم الامتحان", tasks:[["#/ielts/home","اقرأ دليل الامتحان والمعايير الأربعة"],["#/grammar/arab","قواعد: أشهر أخطاء العرب"],["#/grammar/pres","قواعد: Present Simple"],["#/grammar/art","قواعد: Articles"],["#/ielts/skills/ss1","Speaking Part 1: تقنية A-R-E"],["#/ielts/skills/ls1","Listening: التهجئة والأرقام"],["#/pron/chart","مختبر اللفظ: الأصوات الصعبة (15 دقيقة يومياً)"]]},
  { w:2, t:"الأزمنة + Listening", tasks:[["#/grammar/pp","قواعد: Present Perfect"],["#/grammar/past","قواعد: Past Simple"],["#/grammar/narr","قواعد: أزمنة السرد"],["#/ielts/skills/ls2","Listening: الفخاخ"],["#/ielts/skills/ls3","Listening: الخرائط"],["#/ielts/listening/l1","تمرين Listening قسم 1"],["#/ielts/skills/ss2","Speaking Part 2: خطة الدقيقة"]]},
  { w:3, t:"Reading + الجمل المعقدة", tasks:[["#/grammar/rel","قواعد: Relative clauses"],["#/grammar/cond2","قواعد: الشرط الثاني والثالث"],["#/ielts/skills/rs1","Reading: إدارة الوقت"],["#/ielts/skills/rs2","Reading: TRUE/FALSE/NOT GIVEN"],["#/ielts/skills/rs4","Reading: Paraphrase"],["#/ielts/reading/r1","تمرين Reading نص 1"],["#/ielts/speaking/s1","امتحان Speaking كامل 1"]]},
  { w:4, t:"Writing Task 2", tasks:[["#/grammar/link","قواعد: أدوات الربط"],["#/grammar/acad","قواعد: الأسلوب الأكاديمي"],["#/ielts/skills/ws1","Writing: أنواع المقالات"],["#/ielts/skills/ws2","Writing: المقدمة"],["#/ielts/skills/ws3","Writing: فقرة PEEL"],["#/ielts/writing/w1","اكتب مقال Task 2 (Opinion)"],["#/ielts/vocab","مفردات: Education + Technology"]]},
  { w:5, t:"Writing Task 1 + Speaking Part 3", tasks:[["#/grammar/pass","قواعد: Passive"],["#/grammar/comp","قواعد: المقارنة"],["#/ielts/skills/ws4","Task 1: Overview ولغة الأرقام"],["#/ielts/skills/ws5","Task 1: Process & Maps"],["#/ielts/writing/w5","اكتب Task 1 (Bar chart)"],["#/ielts/skills/ss3","Speaking Part 3: O-R-E-O"],["#/ielts/speaking/s3","امتحان Speaking كامل 3"]]},
  { w:6, t:"امتحانات كاملة بالوقت", tasks:[["#/ielts/full/listening","Listening كامل (40 سؤال)"],["#/ielts/full/reading","Reading كامل (60 دقيقة)"],["#/ielts/writing/w2","Writing Task 2 (Discussion)"],["#/ielts/writing/w6","Writing Task 1 (Line graph)"],["#/ielts/speaking/random","Speaking عشوائي من البنك"],["#/grammar/ger","قواعد: Gerunds & Infinitives"]]},
  { w:7, t:"معالجة نقاط الضعف", tasks:[["#/ielts/skills/ws6","Writing: الأخطاء التي تحد من الدرجة"],["#/ielts/skills/rs3","Reading: Matching Headings"],["#/ielts/skills/ls4","Listening: MCQ & matching"],["#/grammar/inv","قواعد: التوكيد والقلب (Band 8)"],["#/ielts/writing/w3","Writing Task 2 (Problem/Solution)"],["#/ielts/writing/w7","Writing Task 1 (Process)"],["#/ielts/speaking/random","Speaking عشوائي مرتين"]]},
  { w:8, t:"المحاكاة النهائية والثقة", tasks:[["#/ielts/full/listening","أعد Listening الكامل بدون إعادة"],["#/ielts/full/reading","أعد Reading الكامل"],["#/ielts/writing/w4","Writing Task 2 (Adv/Dis) في 40 دقيقة"],["#/ielts/writing/w8","Writing Task 1 (Table) في 20 دقيقة"],["#/ielts/speaking/random","Speaking: 3 امتحانات بإخفاء الأسئلة"],["#/ielts/skills/ss4","راجع حيل الطلاقة واللفظ"]]}
];
