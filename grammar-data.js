/* =========================================================
   دورة القواعد الإنجليزية الكاملة A1 → C1 (مع تمارين مصححة)
   quiz types: mc {q,o,a,e} | gap {q,a:[...],e} | fix {q,a:[...],e} | order {w:[...],a,e}
   ========================================================= */
const GRAMMAR = [
/* ======================= A1–A2 ======================= */
{ id:"be", lvl:"A1", t:"Verb to be", ar:"فعل الكينونة am / is / are",
  body:`<p>بالعربي نقول «أنا طالب» بدون فعل. <b>بالإنجليزي لا توجد جملة بدون فعل</b>، لذلك نستخدم <b>be</b> بمعنى «يكون».</p>
<table><tr><th>الضمير</th><th>إثبات</th><th>نفي</th><th>سؤال</th></tr>
<tr><td>I</td><td>I <b>am</b> (I'm)</td><td>I'm not</td><td>Am I...?</td></tr>
<tr><td>he / she / it</td><td>he <b>is</b> (he's)</td><td>he isn't</td><td>Is he...?</td></tr>
<tr><td>you / we / they</td><td>they <b>are</b> (they're)</td><td>they aren't</td><td>Are they...?</td></tr></table>
<p>نستخدمه مع: الاسم (I'm a teacher)، الصفة (She's tired)، المكان (We're at home)، العمر (I'm 30 — وليس I have 30!).</p>
<p>🔊 <b>اللفظ:</b> في الكلام نستخدم الاختصار دائماً: I'm /aɪm/، he's /hiːz/، they're /ðeə/ (مثل there).</p>`,
  mistakes:[["He teacher.","He is a teacher.","لا تحذف is أبداً."],["I have 25 years.","I am 25 (years old).","العمر بـ be وليس have."],["She is agree.","She agrees.","agree فعل، لا تضع is قبله."]],
  ex:[["I'm from Deir ez-Zor.","أنا من دير الزور."],["She isn't at work today.","هي ليست في العمل اليوم."],["Are you ready?","هل أنت جاهز؟"],["They're very friendly.","هم ودودون جداً."]],
  quiz:[
    {t:"gap",q:"My brother ___ a doctor.",a:["is","'s"],e:"brother = he → is"},
    {t:"gap",q:"We ___ hungry. Let's eat!",a:["are","'re"],e:"we → are"},
    {t:"gap",q:"I ___ not tired.",a:["am"],e:"I → am"},
    {t:"mc",q:"___ your parents at home?",o:["Is","Are","Am"],a:1,e:"parents جمع → Are"},
    {t:"mc",q:"How old are you? — ...",o:["I have 30.","I am 30.","I'm have 30."],a:1,e:"العمر بـ be."},
    {t:"fix",q:"My sister very smart.",a:["my sister is very smart","my sister's very smart"],e:"الجملة تحتاج فعل: is."},
    {t:"fix",q:"They is from Syria.",a:["they are from syria","they're from syria"],e:"they → are"},
    {t:"order",w:["Deir","from","is","ez-Zor","She"],a:"She is from Deir ez-Zor",e:"فاعل + فعل + تكملة."}
  ]},
{ id:"pres", lvl:"A1", t:"Present Simple", ar:"المضارع البسيط",
  body:`<p>نستخدمه لـ: <b>العادات</b> (I drink coffee every morning)، <b>الحقائق</b> (Water boils at 100°C)، <b>الجداول الثابتة</b> (The train leaves at 8).</p>
<p><b>القاعدة الذهبية:</b> مع <b>he / she / it</b> نضيف <b>-s</b> للفعل: I work → She work<b>s</b>.</p>
<table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
<tr><td>إثبات</td><td>I <b>work</b></td><td>she <b>works</b></td></tr>
<tr><td>نفي</td><td>I <b>don't</b> work</td><td>she <b>doesn't</b> work (بدون s!)</td></tr>
<tr><td>سؤال</td><td><b>Do</b> you work?</td><td><b>Does</b> she work? (بدون s!)</td></tr></table>
<p>تهجئة: go → goes، watch → watches، study → studies، have → <b>has</b>.</p>
<p>كلمات الدلالة: always, usually, often, sometimes, never, every day. وتأتي <b>قبل الفعل الأساسي</b>: I <b>always</b> get up early (لكن بعد be: I'm <b>always</b> late).</p>
<p>🔊 <b>اللفظ:</b> -s تُلفظ /s/ (works)، /z/ (lives)، /ɪz/ (watches).</p>`,
  mistakes:[["She work in a bank.","She works in a bank.","لا تنسَ s مع he/she/it."],["He doesn't works.","He doesn't work.","بعد doesn't الفعل بدون s."],["I am work every day.","I work every day.","لا تجمع am مع الفعل."],["Where you live?","Where do you live?","السؤال يحتاج do."]],
  ex:[["She works in a hospital.","هي تعمل في مستشفى."],["I usually walk to work.","عادة أمشي إلى العمل."],["Does he speak German?","هل يتكلم الألمانية؟"],["We don't eat meat.","نحن لا نأكل اللحم."]],
  quiz:[
    {t:"gap",q:"My father ___ (work) in a factory.",a:["works"],e:"he → works"},
    {t:"gap",q:"She ___ (not / like) coffee.",a:["doesn't like","does not like"],e:"doesn't + مصدر"},
    {t:"gap",q:"___ you speak English?",a:["do"],e:"you → Do"},
    {t:"gap",q:"He ___ (watch) TV every evening.",a:["watches"],e:"watch → watches"},
    {t:"mc",q:"Where ___ your sister live?",o:["do","does","is"],a:1,e:"sister = she → does"},
    {t:"mc",q:"I ___ late for work.",o:["never am","am never","never"],a:1,e:"الظرف بعد be."},
    {t:"fix",q:"He go to the gym every Monday.",a:["he goes to the gym every monday"],e:"he → goes"},
    {t:"fix",q:"Does she likes tea?",a:["does she like tea","does she like tea?"],e:"بعد does: like بدون s."},
    {t:"order",w:["usually","I","to","walk","work"],a:"I usually walk to work",e:"الظرف قبل الفعل."}
  ]},
{ id:"cont", lvl:"A1", t:"Present Continuous", ar:"المضارع المستمر",
  body:`<p><b>am/is/are + فعل-ing</b>. نستخدمه لـ: ما يحدث <b>الآن</b> (I'm reading)، ما يحدث <b>هذه الفترة</b> (I'm learning English this year)، <b>الخطط المرتبة</b> (I'm meeting Ali tomorrow).</p>
<p><b>الفرق مع البسيط:</b> I <b>work</b> in a bank (عملي الدائم) ↔ I'm <b>working</b> from home this week (مؤقت).</p>
<p>⚠️ <b>أفعال الحالة</b> لا تأتي عادة بـ ing: know, like, love, want, need, understand, believe, own, seem.<br>❌ I'm knowing ✅ I know.</p>
<p>تهجئة: make → making، swim → swimming، lie → lying.</p>`,
  mistakes:[["I am understand.","I understand.","understand فعل حالة."],["She cooking now.","She is cooking now.","لا تحذف is."],["I'm wanting a coffee.","I want a coffee.","want فعل حالة."]],
  ex:[["What are you doing right now?","ماذا تفعل الآن؟"],["I'm studying for my IELTS exam.","أدرس لامتحان الآيلتس."],["It's raining again.","إنها تمطر مجدداً."],["We're flying to Istanbul on Friday.","نسافر إلى إسطنبول يوم الجمعة."]],
  quiz:[
    {t:"gap",q:"Look! The children ___ (play) in the garden.",a:["are playing","'re playing"],e:"الآن → are playing"},
    {t:"gap",q:"I ___ (not / work) today. It's my day off.",a:["am not working","'m not working"],e:"am not + ing"},
    {t:"mc",q:"Water ___ at 100 degrees.",o:["boils","is boiling"],a:0,e:"حقيقة علمية → بسيط."},
    {t:"mc",q:"I ___ what you mean.",o:["understand","am understanding"],a:0,e:"فعل حالة."},
    {t:"mc",q:"She usually drives, but this week she ___ the bus.",o:["takes","is taking"],a:1,e:"مؤقت → مستمر."},
    {t:"fix",q:"He is liking his new job.",a:["he likes his new job"],e:"like فعل حالة."},
    {t:"fix",q:"They watching a film.",a:["they are watching a film","they're watching a film"],e:"are + ing"},
    {t:"order",w:["meeting","I'm","tomorrow","Sara"],a:"I'm meeting Sara tomorrow",e:"خطة مرتبة."}
  ]},
{ id:"art", lvl:"A1", t:"Articles a / an / the", ar:"أدوات التعريف والتنكير",
  body:`<p><b>a / an</b> = واحد غير محدد، مع المفرد المعدود فقط: a book، <b>an</b> apple (قبل <b>صوت</b> حركة: an hour، a university).</p>
<p><b>the</b> = محدد ومعروف للطرفين: the book on the table، الشيء الوحيد: the sun، the internet، الآلات الموسيقية: play the oud.</p>
<p><b>بدون أداة (Zero article)</b> — هنا يخطئ العرب كثيراً لأننا نقول «الحياة صعبة»: <br>• الكلام العام بالجمع أو غير المعدود: <b>Life</b> is hard. <b>People</b> are kind. I love <b>music</b>.<br>• أغلب الدول والمدن واللغات والوجبات: Syria, Germany, English, breakfast.<br>• go to <b>school / work / bed</b>, at <b>home</b>.</p>
<p>استثناءات الدول: <b>the</b> UK, <b>the</b> USA, <b>the</b> UAE, <b>the</b> Netherlands. والأنهار: <b>the</b> Euphrates.</p>`,
  mistakes:[["The life is beautiful.","Life is beautiful.","الكلام العام بدون the."],["I am engineer.","I am an engineer.","المهنة تحتاج a/an."],["I go to the work by the bus.","I go to work by bus.","تعابير ثابتة بدون the."],["She is a honest person.","She is an honest person.","h صامتة → an."]],
  ex:[["Deir ez-Zor is on the Euphrates.","دير الزور على نهر الفرات."],["Education is important.","التعليم مهم."],["I bought a car. The car is red.","اشتريت سيارة. السيارة حمراء."],["She's an engineer.","هي مهندسة."]],
  quiz:[
    {t:"mc",q:"I'm ___ teacher.",o:["a","an","the","—"],a:0,e:"مهنة مفردة."},
    {t:"mc",q:"It takes ___ hour to get there.",o:["a","an","the"],a:1,e:"hour تبدأ بصوت حركة."},
    {t:"mc",q:"___ money can't buy happiness.",o:["The","A","— (لا شيء)"],a:2,e:"كلام عام."},
    {t:"mc",q:"I live near ___ Euphrates.",o:["the","a","— (لا شيء)"],a:0,e:"الأنهار مع the."},
    {t:"mc",q:"She studied in ___ United Kingdom.",o:["the","— (لا شيء)"],a:0,e:"the UK."},
    {t:"fix",q:"The children need the love.",a:["children need love"],e:"كلام عام."},
    {t:"fix",q:"He is a university student and a honest man.",a:["he is a university student and an honest man"],e:"university = a (صوت ي)، honest = an."},
    {t:"gap",q:"I usually have ___ breakfast at 7. (اكتب no إذا لا يلزم)",a:["no","-","—"],e:"الوجبات بدون أداة."}
  ]},
{ id:"count", lvl:"A2", t:"Countable & Uncountable", ar:"المعدود وغير المعدود",
  body:`<p><b>معدود</b>: له مفرد وجمع: a book, two books. <b>غير معدود</b>: لا جمع له ولا a/an: water, money, advice, information, furniture, news, research, homework, luggage, equipment, traffic.</p>
<table><tr><th></th><th>معدود (جمع)</th><th>غير معدود</th></tr>
<tr><td>كثير (سؤال/نفي)</td><td>many books</td><td>much money</td></tr>
<tr><td>كثير (إثبات)</td><td>a lot of books</td><td>a lot of money</td></tr>
<tr><td>قليل</td><td>a few books</td><td>a little money</td></tr>
<tr><td>كم؟</td><td>How many?</td><td>How much?</td></tr></table>
<p><b>some</b> في الإثبات والعرض (Would you like some tea?)، <b>any</b> في النفي والسؤال (Have you got any questions?).</p>
<p>⚠️ للـ IELTS: <b>informations, advices, researches, equipments</b> كلها أخطاء! قل: a piece of advice, some information.</p>`,
  mistakes:[["She gave me many advices.","She gave me a lot of advice.","advice غير معدودة."],["I need an information.","I need some information.","information غير معدودة."],["How much people?","How many people?","people معدود."]],
  ex:[["Can I give you a piece of advice?","هل أعطيك نصيحة؟"],["There's too much traffic today.","الزحمة كثيرة اليوم."],["How many languages do you speak?","كم لغة تتكلم؟"],["I have a few friends in Berlin.","لدي بعض الأصدقاء في برلين."]],
  quiz:[
    {t:"mc",q:"How ___ sugar do you want?",o:["many","much"],a:1,e:"sugar غير معدود."},
    {t:"mc",q:"There aren't ___ eggs left.",o:["some","any"],a:1,e:"نفي → any."},
    {t:"mc",q:"I have ___ time, so let's talk.",o:["a few","a little"],a:1,e:"time غير معدود."},
    {t:"mc",q:"Which is correct?",o:["Some useful informations","Some useful information"],a:1,e:"لا جمع."},
    {t:"gap",q:"How ___ countries have you visited?",a:["many"],e:"countries معدود."},
    {t:"fix",q:"We did many researches on this topic.",a:["we did a lot of research on this topic","we did much research on this topic"],e:"research غير معدودة."},
    {t:"fix",q:"My luggages are heavy.",a:["my luggage is heavy"],e:"luggage غير معدود ومفرد."},
    {t:"order",w:["of","piece","me","advice","a","Give"],a:"Give me a piece of advice",e:"a piece of + غير معدود."}
  ]},
{ id:"past", lvl:"A2", t:"Past Simple", ar:"الماضي البسيط",
  body:`<p>لحدث <b>منتهٍ في وقت محدد</b> في الماضي: yesterday, last year, in 2015, two days ago.</p>
<p><b>المنتظم:</b> + ed (worked, played, studied). <b>الشاذ:</b> يُحفظ (go → went, see → saw, buy → bought, take → took, have → had, make → made, come → came, eat → ate, write → wrote, think → thought).</p>
<table><tr><th>إثبات</th><td>I <b>visited</b> Paris.</td></tr><tr><th>نفي</th><td>I <b>didn't visit</b> Paris. (المصدر!)</td></tr><tr><th>سؤال</th><td><b>Did</b> you <b>visit</b> Paris? (المصدر!)</td></tr></table>
<p><b>was / were</b>: ماضي be: I was tired. They were at home.</p>
<p>🔊 لفظ -ed: /t/ worked، /d/ played، /ɪd/ wanted — راجع مختبر اللفظ.</p>`,
  mistakes:[["I didn't went.","I didn't go.","بعد didn't المصدر."],["Did you saw him?","Did you see him?","بعد did المصدر."],["I was go to school.","I went to school.","لا تجمع was مع الفعل."],["Yesterday I go to the market.","Yesterday I went to the market.","yesterday → ماضي."]],
  ex:[["I moved to Germany three years ago.","انتقلت إلى ألمانيا قبل ثلاث سنوات."],["We didn't have much money.","لم يكن معنا مال كثير."],["Where did you grow up?","أين نشأت؟"],["I grew up in Deir ez-Zor.","نشأت في دير الزور."]],
  quiz:[
    {t:"gap",q:"Last summer we ___ (go) to the sea.",a:["went"],e:"go → went"},
    {t:"gap",q:"She ___ (not / call) me yesterday.",a:["didn't call","did not call"],e:"didn't + مصدر"},
    {t:"gap",q:"___ you enjoy the party?",a:["did"],e:"سؤال ماضٍ."},
    {t:"gap",q:"I ___ (buy) a new phone last week.",a:["bought"],e:"buy → bought"},
    {t:"gap",q:"They ___ (be) very tired after the trip.",a:["were"],e:"they → were"},
    {t:"mc",q:"What time ___ you get up yesterday?",o:["do","did","were"],a:1,e:"ماضٍ → did."},
    {t:"fix",q:"I didn't saw the message.",a:["i didn't see the message","i did not see the message"],e:"didn't see."},
    {t:"fix",q:"He was study medicine in Deir ez-Zor.",a:["he studied medicine in deir ez-zor"],e:"studied."},
    {t:"order",w:["up","in","I","Deir","grew","ez-Zor"],a:"I grew up in Deir ez-Zor",e:"grew up = نشأ."}
  ]},
{ id:"quest", lvl:"A2", t:"Questions", ar:"تكوين الأسئلة",
  body:`<p>العربي يسأل بتغيير النبرة فقط: «أنت جاهز؟». الإنجليزي <b>يقلب الترتيب</b>:</p>
<p><b>القاعدة:</b> (أداة سؤال) + <b>فعل مساعد</b> + فاعل + فعل أساسي؟<br>Where <b>do</b> you live? / What <b>is</b> she doing? / Why <b>did</b> they leave? / How long <b>have</b> you lived here?</p>
<p>الأفعال المساعدة: be (am/is/are/was/were)، do/does/did، have/has (للتام)، will, can, should...</p>
<p><b>سؤال عن الفاعل</b> بدون do: <b>Who called</b> you? (لا: Who did call). <b>What happened?</b></p>
<p><b>السؤال غير المباشر</b> (مهذب): Can you tell me <b>where the station is</b>? (ترتيب عادي، بدون do).</p>
<p>🔊 نعم/لا ↗ ، wh- ↘.</p>`,
  mistakes:[["Where you work?","Where do you work?","الفعل المساعد."],["Why she is sad?","Why is she sad?","اقلب الترتيب."],["Can you tell me where is the bank?","Can you tell me where the bank is?","سؤال غير مباشر: ترتيب عادي."],["Who did break the window?","Who broke the window?","السؤال عن الفاعل بدون did."]],
  ex:[["How long have you been learning English?","منذ متى تتعلم الإنجليزية؟"],["What do you do for a living?","ما عملك؟"],["Do you know what time it is?","هل تعرف كم الساعة؟"],["Who told you that?","من قال لك ذلك؟"]],
  quiz:[
    {t:"mc",q:"Where ___ you born?",o:["did","were","are"],a:1,e:"be born → were you born."},
    {t:"mc",q:"Who ___ the last cake?",o:["did eat","ate"],a:1,e:"سؤال عن الفاعل."},
    {t:"mc",q:"Could you tell me ___?",o:["where is the toilet","where the toilet is"],a:1,e:"غير مباشر."},
    {t:"fix",q:"What you are doing?",a:["what are you doing","what are you doing?"],e:"اقلب: are you."},
    {t:"fix",q:"Why she didn't come?",a:["why didn't she come","why didn't she come?"],e:"didn't she."},
    {t:"order",w:["you","have","long","How","lived","here"],a:"How long have you lived here",e:"أداة + have + فاعل + فعل."},
    {t:"order",w:["is","know","you","Do","it","what","time"],a:"Do you know what time it is",e:"السؤال المضمّن بترتيب عادي."}
  ]},
{ id:"prep", lvl:"A2", t:"Prepositions in / on / at", ar:"حروف الجر للزمان والمكان",
  body:`<table><tr><th></th><th>الزمان</th><th>المكان</th></tr>
<tr><td><b>at</b> (نقطة)</td><td>at 5 o'clock, at night, at the weekend (بريطاني)</td><td>at home, at work, at the station, at the door</td></tr>
<tr><td><b>on</b> (سطح / يوم)</td><td>on Monday, on 5 May, on my birthday</td><td>on the table, on the wall, on the second floor, on the bus</td></tr>
<tr><td><b>in</b> (داخل / فترة)</td><td>in May, in 2020, in summer, in the morning</td><td>in Syria, in Berlin, in the room, in a car</td></tr></table>
<p>بدون حرف جر: <b>next/last/this/every</b> + زمن: I'll see you next week (وليس in next week). و <b>go home</b> (بدون to).</p>
<p>أخطاء شائعة: married <b>to</b> (لا with)، depend <b>on</b> (لا of)، good <b>at</b>، interested <b>in</b>، arrive <b>in</b> a city / <b>at</b> a place.</p>`,
  mistakes:[["I was born in 5 May.","I was born on 5 May.","التاريخ → on."],["See you in next week.","See you next week.","next بدون حرف جر."],["She is married with a doctor.","She is married to a doctor.","married to."],["It depends of the weather.","It depends on the weather.","depend on."]],
  ex:[["I was born on the 3rd of March.","وُلدت في 3 آذار."],["My office is on the fourth floor.","مكتبي في الطابق الرابع."],["I usually study in the evening.","عادة أدرس في المساء."],["She's good at maths and interested in science.","هي جيدة في الرياضيات ومهتمة بالعلوم."]],
  quiz:[
    {t:"mc",q:"The meeting is ___ Tuesday.",o:["in","on","at"],a:1,e:"يوم → on"},
    {t:"mc",q:"I'll call you ___ 6 p.m.",o:["in","on","at"],a:2,e:"ساعة → at"},
    {t:"mc",q:"He moved to Germany ___ 2016.",o:["in","on","at"],a:0,e:"سنة → in"},
    {t:"mc",q:"We arrived ___ Berlin late.",o:["to","in","at"],a:1,e:"مدينة → arrive in"},
    {t:"gap",q:"I'm interested ___ history.",a:["in"],e:"interested in"},
    {t:"gap",q:"It depends ___ the price.",a:["on"],e:"depend on"},
    {t:"fix",q:"I'll start my new job in next month.",a:["i'll start my new job next month","i will start my new job next month"],e:"next بدون in."},
    {t:"fix",q:"I go to home at 5.",a:["i go home at 5","i go home at five"],e:"go home."}
  ]},
{ id:"comp", lvl:"A2", t:"Comparatives & Superlatives", ar:"المقارنة والتفضيل",
  body:`<table><tr><th>الصفة</th><th>مقارنة (أكثر)</th><th>تفضيل (الأكثر)</th></tr>
<tr><td>مقطع واحد: cheap</td><td>cheap<b>er</b> than</td><td>the cheap<b>est</b></td></tr>
<tr><td>تنتهي بـ y: easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td></tr>
<tr><td>طويلة: expensive</td><td><b>more</b> expensive than</td><td><b>the most</b> expensive</td></tr>
<tr><td>شاذة</td><td>good → better, bad → worse, far → further</td><td>the best, the worst, the furthest</td></tr></table>
<p>مقارنة التساوي: <b>as ... as</b>: Berlin is not <b>as</b> big <b>as</b> London.<br>للتقوية: <b>much / far / a lot</b> cheaper، وقليلاً: <b>slightly / a bit</b> cheaper.<br>تراكيب Band 7: <b>The more</b> you practise, <b>the better</b> you get.</p>`,
  mistakes:[["more better","better","لا تجمع more مع er."],["He is taller from me.","He is taller than me.","than وليس from."],["It's the most cheap.","It's the cheapest.","قصيرة → est."]],
  ex:[["Life in the city is more expensive than in the countryside.","الحياة في المدينة أغلى من الريف."],["This is the best decision I've ever made.","هذا أفضل قرار اتخذته."],["The more you read, the more you learn.","كلما قرأت أكثر، تعلمت أكثر."],["Online courses are much cheaper than traditional ones.","الدورات الإلكترونية أرخص بكثير."]],
  quiz:[
    {t:"gap",q:"My new flat is ___ (big) than my old one.",a:["bigger"],e:"big → bigger"},
    {t:"gap",q:"This is the ___ (good) restaurant in town.",a:["best"],e:"good → the best"},
    {t:"gap",q:"English is ___ (easy) than German for me.",a:["easier"],e:"easy → easier"},
    {t:"mc",q:"Flights are ___ than trains.",o:["more fast","faster","fastest"],a:1,e:"fast → faster"},
    {t:"mc",q:"She's not as tall ___ her brother.",o:["than","as","like"],a:1,e:"as ... as"},
    {t:"fix",q:"Today is more hotter than yesterday.",a:["today is hotter than yesterday"],e:"hotter فقط."},
    {t:"order",w:["the","you","more","practise","better","the","you","get"],a:"The more you practise the better you get",e:"The more..., the better..."}
  ]},
{ id:"fut", lvl:"A2", t:"Future forms", ar:"المستقبل: will / going to / المستمر",
  body:`<ul><li><b>will</b>: قرار لحظي (I'll answer the phone)، وعد، توقع بناءً على رأي (I think it'll rain).</li>
<li><b>going to</b>: نية مخطط لها مسبقاً (I'm going to study medicine)، توقع بدليل (Look at the clouds! It's going to rain).</li>
<li><b>Present continuous</b>: ترتيب ثابت مع وقت ومكان (I'm meeting the doctor at 3).</li>
<li><b>Present simple</b>: جداول (The exam starts at 9).</li></ul>
<p>بعد <b>when, if, as soon as, before, after</b> للمستقبل نستخدم المضارع: I'll call you <b>when I arrive</b> (لا when I will arrive).</p>`,
  mistakes:[["I will to go.","I will go.","will + مصدر بدون to."],["When I will finish, I'll call you.","When I finish, I'll call you.","بعد when مضارع."],["I go to travel next week.","I'm going to travel next week.","going to للنية."]],
  ex:[["I'm going to take the IELTS exam in June.","سأقدم الآيلتس في حزيران."],["Don't worry, I'll help you.","لا تقلق، سأساعدك."],["I'll text you as soon as I land.","سأراسلك فور الهبوط."],["What are you doing this weekend?","ماذا ستفعل هذا الأسبوع؟"]],
  quiz:[
    {t:"mc",q:"The phone's ringing. — I ___ it.",o:["am going to get","'ll get"],a:1,e:"قرار لحظي."},
    {t:"mc",q:"I've decided. I ___ apply for a master's.",o:["will","am going to"],a:1,e:"نية مخططة."},
    {t:"mc",q:"I'll call you when I ___ home.",o:["will get","get"],a:1,e:"بعد when مضارع."},
    {t:"gap",q:"Look at that car! It ___ (crash)!",a:["is going to crash","'s going to crash"],e:"دليل → going to."},
    {t:"fix",q:"I will to visit my family.",a:["i will visit my family","i'll visit my family"],e:"بدون to."},
    {t:"fix",q:"If it will rain, we'll stay home.",a:["if it rains, we'll stay home","if it rains we'll stay home","if it rains, we will stay home"],e:"بعد if مضارع."}
  ]},

/* ======================= B1 ======================= */
{ id:"pp", lvl:"B1", t:"Present Perfect vs Past Simple", ar:"المضارع التام مقابل الماضي",
  body:`<p><b>have/has + التصريف الثالث</b> (worked, been, seen, done...). يربط الماضي <b>بالحاضر</b>.</p>
<ul><li><b>خبرة حياتية بدون وقت</b>: I've visited Turkey twice. Have you ever tried sushi?</li>
<li><b>شيء بدأ ومستمر</b>: I've lived here <b>for</b> 5 years / <b>since</b> 2019.</li>
<li><b>نتيجة واضحة الآن</b>: I've lost my keys (ما زلت لا أجدها).</li>
<li>مع <b>just, already, yet, ever, never, recently, so far</b>.</li></ul>
<p><b>Past simple</b> عندما نذكر <b>وقتاً منتهياً</b>: I visited Turkey <b>in 2019</b>. ❌ I have visited Turkey in 2019.</p>
<p>🔑 <b>for</b> + مدة (for 3 years)، <b>since</b> + نقطة بداية (since Monday، since I was a child).</p>
<p>💡 في IELTS Speaking: How long have you...? — جاوب بالتام: I've been learning English for 2 years.</p>`,
  mistakes:[["I have seen him yesterday.","I saw him yesterday.","yesterday → ماضٍ."],["I live here since 2018.","I've lived here since 2018.","مستمر حتى الآن → تام."],["I am here for 3 years.","I've been here for 3 years.","المدة حتى الآن → تام."],["Did you ever go to London?","Have you ever been to London?","خبرة → تام."]],
  ex:[["I've been to Turkey three times.","زرت تركيا ثلاث مرات."],["She has just finished her essay.","أنهت مقالها للتو."],["Have you finished yet?","هل انتهيت بعد؟"],["I've known her since we were children.","أعرفها منذ كنا أطفالاً."]],
  quiz:[
    {t:"mc",q:"I ___ my homework last night.",o:["have done","did"],a:1,e:"last night → ماضٍ."},
    {t:"mc",q:"She ___ in Germany for six years.",o:["lives","has lived","lived"],a:1,e:"مستمر حتى الآن."},
    {t:"mc",q:"I've worked here ___ 2020.",o:["for","since","from"],a:1,e:"نقطة بداية → since."},
    {t:"mc",q:"___ you ever ___ a camel?",o:["Did / ride","Have / ridden"],a:1,e:"خبرة → تام."},
    {t:"gap",q:"I ___ (not / see) him since Monday.",a:["haven't seen","have not seen"],e:"haven't + seen"},
    {t:"gap",q:"We ___ (know) each other for ten years.",a:["have known","'ve known"],e:"know فعل حالة → have known."},
    {t:"fix",q:"I have met him in 2015.",a:["i met him in 2015"],e:"سنة محددة → ماضٍ."},
    {t:"fix",q:"I am learning English since two years.",a:["i have been learning english for two years","i've been learning english for two years"],e:"تام مستمر + for."}
  ]},
{ id:"ppc", lvl:"B1", t:"Present Perfect Continuous", ar:"المضارع التام المستمر",
  body:`<p><b>have/has been + ing</b>: نشاط بدأ في الماضي و<b>مستمر</b> حتى الآن أو انتهى للتو مع أثر واضح. يركز على <b>المدة والاستمرار</b>.</p>
<p>I've <b>been waiting</b> for an hour! / You look tired. — I've <b>been running</b>.</p>
<p><b>الفرق:</b> I've <b>written</b> three essays (عدد/نتيجة) ↔ I've <b>been writing</b> all morning (مدة/نشاط).</p>
<p>⚠️ أفعال الحالة تبقى بالتام البسيط: I've <b>known</b> her for years (لا been knowing).</p>`,
  mistakes:[["I am waiting since an hour.","I've been waiting for an hour.","المدة حتى الآن."],["I've been knowing him for years.","I've known him for years.","know فعل حالة."]],
  ex:[["I've been studying English for two years.","أدرس الإنجليزية منذ سنتين."],["How long have you been living here?","منذ متى تعيش هنا؟"],["It's been raining all day.","إنها تمطر طوال اليوم."],["She's been working too hard recently.","هي تعمل بجهد زائد مؤخراً."]],
  quiz:[
    {t:"gap",q:"I ___ (wait) here for 40 minutes!",a:["have been waiting","'ve been waiting"],e:"مدة مستمرة."},
    {t:"mc",q:"I've ___ five emails this morning.",o:["written","been writing"],a:0,e:"عدد → تام بسيط."},
    {t:"mc",q:"How long ___ you been learning German?",o:["are","have","did"],a:1,e:"have you been."},
    {t:"fix",q:"She is working here since 2021.",a:["she has been working here since 2021","she's been working here since 2021"],e:"تام مستمر."},
    {t:"order",w:["been","for","I've","hours","studying","two"],a:"I've been studying for two hours",e:"have been + ing + for."}
  ]},
{ id:"narr", lvl:"B1", t:"Past Continuous & Past Perfect", ar:"أزمنة السرد: الماضي المستمر والتام",
  body:`<p><b>Past continuous</b> (was/were + ing): خلفية حدث كان مستمراً عندما قاطعه حدث آخر:<br>I <b>was walking</b> home <b>when</b> it <b>started</b> to rain.</p>
<p><b>Past perfect</b> (had + تصريف ثالث): حدث وقع <b>قبل</b> حدث ماضٍ آخر:<br>When I arrived, the train <b>had</b> already <b>left</b>.</p>
<p>💡 هذه الأزمنة ممتازة في <b>IELTS Speaking Part 2</b> عند رواية قصة: «I had never seen snow before, so when we arrived...». استعمالها يرفع درجة Grammar.</p>
<p><b>while</b> + مستمر، <b>when</b> + بسيط غالباً.</p>`,
  mistakes:[["When I arrived, the film already started.","When I arrived, the film had already started.","الأقدم → had started."],["I was study when he called.","I was studying when he called.","was + ing."]],
  ex:[["I was living in Deir ez-Zor when I met him.","كنت أعيش في دير الزور عندما قابلته."],["She had never travelled abroad before that trip.","لم تكن قد سافرت للخارج قبل تلك الرحلة."],["While we were having dinner, the lights went out.","بينما كنا نتعشى، انقطعت الكهرباء."],["By the time I got there, everyone had left.","عندما وصلت، كان الجميع قد غادر."]],
  quiz:[
    {t:"gap",q:"I ___ (cook) when the phone rang.",a:["was cooking"],e:"خلفية → was cooking"},
    {t:"gap",q:"When we got to the cinema, the film ___ (already / start).",a:["had already started"],e:"الأقدم → had started"},
    {t:"mc",q:"___ I was walking to work, I saw an accident.",o:["While","During"],a:0,e:"while + جملة."},
    {t:"mc",q:"He was tired because he ___ all night.",o:["worked","had worked"],a:1,e:"قبل الحدث الماضي."},
    {t:"fix",q:"They watched TV when I came in.",a:["they were watching tv when i came in"],e:"خلفية مستمرة."},
    {t:"order",w:["had","I","before","never","snow","seen"],a:"I had never seen snow before",e:"had + never + seen."}
  ]},
{ id:"modal1", lvl:"B1", t:"Modals: ability, obligation, advice", ar:"الأفعال الناقصة: القدرة والإلزام والنصيحة",
  body:`<table><tr><th>المعنى</th><th>الحاضر</th><th>الماضي</th></tr>
<tr><td>القدرة</td><td>can / be able to</td><td>could / was able to</td></tr>
<tr><td>الإلزام</td><td>must (من رأيي) / have to (قانون، ظرف خارجي)</td><td>had to</td></tr>
<tr><td>عدم الضرورة</td><td>don't have to (ليس ضرورياً)</td><td>didn't have to</td></tr>
<tr><td>المنع</td><td>mustn't (ممنوع!)</td><td>wasn't allowed to</td></tr>
<tr><td>النصيحة</td><td>should / ought to / had better</td><td>should have + pp (ندم)</td></tr></table>
<p>⚠️ <b>mustn't ≠ don't have to</b>: You mustn't smoke (ممنوع) ↔ You don't have to come (اختياري).</p>
<p>بعد الأفعال الناقصة: <b>مصدر بدون to</b> وبدون s: She can swim (لا cans swims).</p>`,
  mistakes:[["She cans speak.","She can speak.","لا s."],["You must to go.","You must go.","بدون to."],["I must went.","I had to go.","ماضي must = had to."],["You mustn't come if you're busy.","You don't have to come if you're busy.","اختياري ≠ ممنوع."]],
  ex:[["I can speak three languages.","أستطيع التحدث بثلاث لغات."],["You should practise speaking every day.","يجب أن تتدرب على المحادثة يومياً."],["We had to leave our home.","اضطررنا لمغادرة منزلنا."],["You don't have to bring anything.","لا داعي أن تحضر شيئاً."]],
  quiz:[
    {t:"mc",q:"You ___ wear a seatbelt. It's the law.",o:["have to","don't have to","should"],a:0,e:"قانون."},
    {t:"mc",q:"It's free. You ___ pay.",o:["mustn't","don't have to"],a:1,e:"غير ضروري."},
    {t:"mc",q:"You ___ touch that. It's dangerous!",o:["mustn't","don't have to"],a:0,e:"ممنوع."},
    {t:"mc",q:"When I was five, I ___ read.",o:["can","could"],a:1,e:"ماضي can."},
    {t:"gap",q:"Yesterday I ___ (must) work until 9 p.m.",a:["had to"],e:"ماضي must → had to"},
    {t:"fix",q:"He should to see a doctor.",a:["he should see a doctor"],e:"بدون to."},
    {t:"fix",q:"She can speaks German.",a:["she can speak german"],e:"بدون s."}
  ]},
{ id:"modal2", lvl:"B1", t:"Modals of deduction", ar:"الاستنتاج: must be / might / can't",
  body:`<p>للتعبير عن درجة يقينك:</p>
<ul><li><b>must</b> = متأكد أنه صحيح (95%): She's not answering. She <b>must be</b> busy.</li>
<li><b>might / may / could</b> = ممكن (50%): He <b>might be</b> at home.</li>
<li><b>can't</b> = متأكد أنه غير صحيح: That <b>can't be</b> true!</li></ul>
<p><b>للماضي</b>: modal + <b>have + pp</b>: He <b>must have forgotten</b>. She <b>might have missed</b> the bus. They <b>can't have seen</b> us.</p>
<p>💡 في IELTS Part 3 هذه التراكيب تُظهر مرونة: «It might be because...», «Governments could have done more».</p>`,
  mistakes:[["He must to be tired.","He must be tired.","بدون to."],["She mustn't be at home, the lights are off.","She can't be at home...","النفي المؤكد = can't."]],
  ex:[["You must be exhausted after the trip.","لا بد أنك منهك بعد الرحلة."],["It might rain later.","قد تمطر لاحقاً."],["That can't be right.","لا يمكن أن يكون هذا صحيحاً."],["They must have left early.","لا بد أنهم غادروا باكراً."]],
  quiz:[
    {t:"mc",q:"He's been working for 12 hours. He ___ be tired.",o:["must","can't","might not"],a:0,e:"متأكد."},
    {t:"mc",q:"She ___ be at work. It's Sunday and the office is closed.",o:["must","can't"],a:1,e:"مستحيل."},
    {t:"mc",q:"I'm not sure where he is. He ___ be in the library.",o:["must","might"],a:1,e:"احتمال."},
    {t:"gap",q:"The floor is wet. It ___ (must / rain) last night.",a:["must have rained"],e:"must have + pp"},
    {t:"fix",q:"She can't has seen us.",a:["she can't have seen us"],e:"can't have + pp"}
  ]},
{ id:"cond1", lvl:"B1", t:"Conditionals 0 & 1", ar:"الجمل الشرطية: الصفري والأول",
  body:`<p><b>الصفري (حقائق)</b>: If + مضارع، مضارع: If you heat ice, it melts.</p>
<p><b>الأول (احتمال حقيقي في المستقبل)</b>: If + <b>مضارع</b>، <b>will</b> + مصدر:<br>If I <b>pass</b> the exam, I'<b>ll apply</b> to university.</p>
<p>⚠️ لا will بعد if: ❌ If I will pass.<br><b>unless</b> = if not: I won't go <b>unless</b> you come.<br>بدائل will: can, might, should, أو أمر: If you see her, <b>tell</b> her to call me.</p>`,
  mistakes:[["If it will rain, I stay home.","If it rains, I'll stay home.","مضارع بعد if، will في الجواب."],["Unless you don't study, you'll fail.","Unless you study, you'll fail.","unless فيها النفي."]],
  ex:[["If you practise every day, you'll improve quickly.","إذا تدربت يومياً ستتحسن بسرعة."],["If I get the job, I'll move to Munich.","إذا حصلت على الوظيفة سأنتقل لميونخ."],["I won't go unless you come with me.","لن أذهب إلا إذا أتيت معي."],["If you need help, just ask.","إذا احتجت مساعدة اسأل فقط."]],
  quiz:[
    {t:"gap",q:"If you ___ (study) hard, you will pass.",a:["study"],e:"if + مضارع"},
    {t:"gap",q:"If it rains tomorrow, we ___ (stay) at home.",a:["will stay","'ll stay"],e:"will + مصدر"},
    {t:"mc",q:"___ you hurry, you'll miss the bus.",o:["If","Unless"],a:1,e:"إن لم تسرع."},
    {t:"fix",q:"If I will see him, I'll tell him.",a:["if i see him, i'll tell him","if i see him i'll tell him","if i see him, i will tell him"],e:"لا will بعد if."},
    {t:"order",w:["you","If","it","need","call","me"],a:"If you need it call me",e:"if + مضارع، أمر."}
  ]},
{ id:"cond2", lvl:"B2", t:"Conditionals 2, 3 & mixed", ar:"الشرط الثاني والثالث والمختلط",
  body:`<p><b>الثاني (خيالي في الحاضر/المستقبل)</b>: If + <b>ماضٍ</b>، <b>would</b> + مصدر:<br>If I <b>had</b> more money, I <b>would travel</b> the world. / If I <b>were</b> you, I'd accept. (were مع كل الضمائر في الرسمي)</p>
<p><b>الثالث (ندم/خيال في الماضي)</b>: If + <b>had + pp</b>، <b>would have + pp</b>:<br>If I <b>had studied</b> harder, I <b>would have passed</b>.</p>
<p><b>المختلط</b>: شرط ماضٍ ← نتيجة حاضرة: If I <b>had learned</b> English as a child, I <b>would be</b> fluent now.</p>
<p>💡 <b>IELTS Speaking Band 7+</b> يحتاج جملاً معقدة. أسئلة مثل «What would you do if...?» أو «If you could change one thing...» تطلب الشرط الثاني مباشرة.</p>
<p>🔊 في الكلام: would have → /wʊdəv/ «وُدَف»، I'd → /aɪd/.</p>`,
  mistakes:[["If I would have money, I would buy a car.","If I had money, I would buy a car.","لا would بعد if."],["If I had known, I would told you.","If I had known, I would have told you.","would have + pp."],["If I was rich, I will travel.","If I were rich, I would travel.","would وليس will."]],
  ex:[["If I were you, I'd take the job.","لو كنت مكانك لقبلت الوظيفة."],["If I could live anywhere, I'd choose a city by the sea.","لو استطعت العيش أينما كان لاخترت مدينة على البحر."],["If I had known about the exam, I would have prepared.","لو عرفت بالامتحان لاستعددت."],["If I hadn't moved to Germany, I wouldn't speak German now.","لو لم أنتقل لألمانيا لما تكلمت الألمانية الآن."]],
  quiz:[
    {t:"gap",q:"If I ___ (have) a car, I would drive to work.",a:["had"],e:"الثاني: if + ماضٍ"},
    {t:"gap",q:"If she had left earlier, she ___ (not / miss) the train.",a:["wouldn't have missed","would not have missed"],e:"الثالث."},
    {t:"mc",q:"If I ___ you, I'd apologise.",o:["am","were","would be"],a:1,e:"If I were you."},
    {t:"mc",q:"What would you do if you ___ the lottery?",o:["win","won","will win"],a:1,e:"الثاني."},
    {t:"mc",q:"If I had saved money, I ___ rich now.",o:["would be","would have been"],a:0,e:"مختلط: نتيجة الآن."},
    {t:"fix",q:"If I would know the answer, I would tell you.",a:["if i knew the answer, i would tell you","if i knew the answer i would tell you","if i knew the answer, i'd tell you"],e:"if + knew."},
    {t:"order",w:["had","If","I","known","have","would","I","come"],a:"If I had known I would have come",e:"الثالث."}
  ]},
{ id:"pass", lvl:"B1", t:"Passive voice", ar:"المبني للمجهول",
  body:`<p><b>be (بنفس زمن الجملة) + التصريف الثالث</b>. نستخدمه عندما يكون الفاعل غير مهم أو مجهولاً، أو في الكتابة الأكاديمية (مهم جداً في IELTS Writing Task 1 — العمليات Process).</p>
<table><tr><th>الزمن</th><th>مبني للمجهول</th></tr>
<tr><td>مضارع</td><td>English <b>is spoken</b> here.</td></tr>
<tr><td>ماضٍ</td><td>The bridge <b>was built</b> in 1927.</td></tr>
<tr><td>تام</td><td>The results <b>have been published</b>.</td></tr>
<tr><td>مستمر</td><td>The road <b>is being repaired</b>.</td></tr>
<tr><td>مع modal</td><td>It <b>can be done</b> / <b>should be reduced</b>.</td></tr></table>
<p>لذكر الفاعل: <b>by</b>: The book was written <b>by</b> Naguib Mahfouz.<br>تراكيب أكاديمية: <b>It is believed that...</b> / <b>It has been argued that...</b></p>`,
  mistakes:[["The bridge built in 1927.","The bridge was built in 1927.","لا تحذف was."],["The letter was wrote.","The letter was written.","التصريف الثالث."],["It is believe that...","It is believed that...","believed."]],
  ex:[["The suspension bridge in Deir ez-Zor was built in the 1920s.","بُني الجسر المعلق في دير الزور في العشرينيات."],["Coffee beans are grown in Brazil.","حبوب القهوة تُزرع في البرازيل."],["The meeting has been cancelled.","أُلغي الاجتماع."],["It is widely believed that exercise improves mood.","يُعتقد على نطاق واسع أن الرياضة تحسن المزاج."]],
  quiz:[
    {t:"gap",q:"German ___ (speak) in Austria.",a:["is spoken"],e:"مضارع مجهول."},
    {t:"gap",q:"The museum ___ (open) in 1995.",a:["was opened"],e:"ماضٍ مجهول."},
    {t:"gap",q:"The results ___ (already / announce).",a:["have already been announced","has already been announced"],e:"تام مجهول."},
    {t:"mc",q:"First, the leaves ___ and dried.",o:["collect","are collected","collected"],a:1,e:"عملية → مجهول."},
    {t:"fix",q:"My car was steal last night.",a:["my car was stolen last night"],e:"stolen."},
    {t:"fix",q:"The house is building now.",a:["the house is being built now"],e:"is being built."},
    {t:"order",w:["is","that","It","believed","widely"],a:"It is widely believed that",e:"تركيب أكاديمي."}
  ]},
{ id:"rel", lvl:"B1", t:"Relative clauses", ar:"الجمل الموصولة: who / which / that / where",
  body:`<p><b>who</b> للأشخاص، <b>which</b> للأشياء، <b>that</b> للاثنين (في المحددة فقط)، <b>where</b> للمكان، <b>whose</b> للملكية، <b>when</b> للزمن.</p>
<p><b>المحددة</b> (ضرورية للمعنى، بدون فواصل): The man <b>who lives next door</b> is a doctor.<br><b>غير المحددة</b> (معلومة إضافية، بين فواصل، لا that): Deir ez-Zor, <b>which is on the Euphrates</b>, is my hometown.</p>
<p>⚠️ <b>أهم خطأ عربي</b>: تكرار الضمير بعد الموصول لأننا نقول «الكتاب الذي قرأتُه»:<br>❌ The book which I read <b>it</b>. ✅ The book which I read.<br>❌ The man who <b>he</b> called me. ✅ The man who called me.</p>`,
  mistakes:[["The book that I bought it is good.","The book that I bought is good.","لا تكرر it."],["My father, that is a teacher, ...","My father, who is a teacher, ...","لا that بين فواصل."],["The city which I was born.","The city where I was born.","مكان → where."]],
  ex:[["My grandfather, who was a farmer, taught me patience.","جدي، الذي كان مزارعاً، علمني الصبر."],["This is the house where I grew up.","هذا البيت الذي نشأت فيه."],["I have a friend whose brother lives in Canada.","لدي صديق يعيش أخوه في كندا."],["The course that I'm taking is really useful.","الدورة التي آخذها مفيدة جداً."]],
  quiz:[
    {t:"mc",q:"The woman ___ helped me was very kind.",o:["which","who","where"],a:1,e:"شخص."},
    {t:"mc",q:"That's the café ___ we first met.",o:["which","where","who"],a:1,e:"مكان."},
    {t:"mc",q:"Berlin, ___ is the capital, is huge.",o:["that","which"],a:1,e:"غير محددة → which."},
    {t:"gap",q:"I met a man ___ son studies with me.",a:["whose"],e:"ملكية."},
    {t:"fix",q:"The film which we watched it was boring.",a:["the film which we watched was boring","the film that we watched was boring","the film we watched was boring"],e:"احذف it."},
    {t:"fix",q:"The teacher who she taught me was strict.",a:["the teacher who taught me was strict","the teacher that taught me was strict"],e:"احذف she."}
  ]},
{ id:"ger", lvl:"B1", t:"Gerunds & Infinitives", ar:"المصدر بـ ing أم to",
  body:`<p><b>+ ing</b> بعد: enjoy, avoid, finish, mind, suggest, consider, keep, miss, can't stand، وبعد <b>حروف الجر</b> دائماً: interested <b>in learning</b>, good <b>at cooking</b>, <b>before leaving</b>, look forward <b>to hearing</b>.</p>
<p><b>+ to</b> بعد: want, decide, hope, plan, agree, refuse, manage, afford, need, would like, seem.</p>
<p><b>يتغير المعنى</b>: stop <b>smoking</b> (ترك التدخين) ↔ stop <b>to smoke</b> (توقف ليدخن). remember <b>locking</b> (أتذكر أني أقفلت) ↔ remember <b>to lock</b> (لا تنسَ أن تقفل). try <b>doing</b> (جرّب) ↔ try <b>to do</b> (حاول).</p>
<p>الـ ing كفاعل: <b>Learning</b> languages is fun.</p>`,
  mistakes:[["I enjoy to read.","I enjoy reading.","enjoy + ing."],["I look forward to hear from you.","I look forward to hearing from you.","to هنا حرف جر."],["I want going home.","I want to go home.","want + to."],["She is good in cook.","She is good at cooking.","at + ing."]],
  ex:[["I enjoy learning new languages.","أستمتع بتعلم لغات جديدة."],["I've decided to take the exam in June.","قررت أن أقدم الامتحان في حزيران."],["I'm looking forward to meeting you.","أتطلع للقائك."],["Thank you for helping me.","شكراً لمساعدتي."]],
  quiz:[
    {t:"gap",q:"I can't afford ___ (buy) a new car.",a:["to buy"],e:"afford + to"},
    {t:"gap",q:"Would you mind ___ (open) the window?",a:["opening"],e:"mind + ing"},
    {t:"gap",q:"She's interested in ___ (study) abroad.",a:["studying"],e:"بعد حرف جر."},
    {t:"mc",q:"I stopped ___ two years ago. Now I'm healthier.",o:["smoking","to smoke"],a:0,e:"ترك."},
    {t:"mc",q:"Remember ___ the door when you leave!",o:["locking","to lock"],a:1,e:"لا تنسَ."},
    {t:"fix",q:"I am used to wake up early.",a:["i am used to waking up early","i'm used to waking up early"],e:"be used to + ing."},
    {t:"fix",q:"I look forward to see you.",a:["i look forward to seeing you"],e:"to + ing."}
  ]},
{ id:"rep", lvl:"B1", t:"Reported speech", ar:"الكلام المنقول",
  body:`<p>عندما ننقل كلام شخص بعد <b>said / told</b> نرجع الزمن خطوة للوراء:</p>
<table><tr><th>المباشر</th><th>المنقول</th></tr>
<tr><td>"I <b>am</b> tired."</td><td>She said (that) she <b>was</b> tired.</td></tr>
<tr><td>"I <b>will</b> call."</td><td>He said he <b>would</b> call.</td></tr>
<tr><td>"I <b>saw</b> it."</td><td>He said he <b>had seen</b> it.</td></tr>
<tr><td>"I <b>can</b> help."</td><td>She said she <b>could</b> help.</td></tr></table>
<p><b>say</b> بدون مفعول (He said that...) ↔ <b>tell</b> + شخص (He told <b>me</b> that...).<br>الأسئلة المنقولة بترتيب عادي: She asked me <b>where I lived</b>. He asked <b>if/whether</b> I was ready.<br>الأوامر: She told me <b>to wait</b>.</p>`,
  mistakes:[["He said me that...","He told me that...","say بدون مفعول."],["She asked me where do I live.","She asked me where I lived.","ترتيب عادي."]],
  ex:[["My teacher told me to practise every day.","معلمي قال لي أن أتدرب يومياً."],["She said she would be late.","قالت إنها ستتأخر."],["He asked me if I had finished.","سألني إذا كنت قد انتهيت."],["They told us not to worry.","قالوا لنا ألا نقلق."]],
  quiz:[
    {t:"mc",q:"He ___ me that he was busy.",o:["said","told"],a:1,e:"tell + شخص."},
    {t:"gap",q:'"I am hungry." → She said she ___ hungry.',a:["was"],e:"am → was"},
    {t:"gap",q:'"I will help you." → He said he ___ help me.',a:["would"],e:"will → would"},
    {t:"fix",q:"She asked me what is my name.",a:["she asked me what my name was"],e:"ترتيب عادي + رجوع الزمن."},
    {t:"fix",q:"The doctor said me to rest.",a:["the doctor told me to rest"],e:"told me to."}
  ]},

/* ======================= B2–C1 (Band 7+) ======================= */
{ id:"link", lvl:"B2", t:"Linking words & contrast", ar:"أدوات الربط والتناقض",
  body:`<p>معيار <b>Coherence & Cohesion</b> = 25% من درجة الكتابة والمحادثة! الأهم: استعملها <b>بدقة</b> وليس بكثرة.</p>
<table><tr><th>الوظيفة</th><th>+ جملة كاملة</th><th>+ اسم / ing</th><th>بين جملتين (بنقطة)</th></tr>
<tr><td>التناقض</td><td>although, even though, while, whereas</td><td>despite, in spite of</td><td>However, Nevertheless</td></tr>
<tr><td>السبب</td><td>because, since, as</td><td>because of, due to, owing to</td><td>—</td></tr>
<tr><td>النتيجة</td><td>so</td><td>—</td><td>Therefore, Consequently, As a result</td></tr>
<tr><td>الإضافة</td><td>and, not only... but also</td><td>as well as, in addition to</td><td>Moreover, Furthermore, In addition</td></tr></table>
<p>⚠️ <b>despite + اسم</b>: Despite <b>the rain</b> / Despite <b>being</b> tired. ❌ Despite it was raining.<br>⚠️ لا تجمع although مع but: ❌ Although it's expensive, but I bought it.</p>`,
  mistakes:[["Although he is rich, but he is unhappy.","Although he is rich, he is unhappy.","لا but مع although."],["Despite it was late, we continued.","Despite the late hour / Although it was late, ...","despite + اسم."],["Because of he was ill...","Because he was ill / Because of his illness","because of + اسم."]],
  ex:[["Although the exam was difficult, I passed.","رغم صعوبة الامتحان نجحت."],["Despite having little money, they were happy.","رغم قلة المال كانوا سعداء."],["Public transport is cheap. However, it is often crowded.","النقل العام رخيص. لكنه مزدحم غالباً."],["Not only is it cheaper, but it is also faster.","ليس أرخص فقط بل أسرع أيضاً."]],
  quiz:[
    {t:"mc",q:"___ the bad weather, the match continued.",o:["Although","Despite","However"],a:1,e:"+ اسم."},
    {t:"mc",q:"___ she was tired, she kept working.",o:["Despite","Even though","In spite of"],a:1,e:"+ جملة."},
    {t:"mc",q:"Prices rose. ___, sales fell.",o:["Although","As a result","Despite"],a:1,e:"نتيجة."},
    {t:"mc",q:"The north is cold, ___ the south is warm.",o:["whereas","despite","therefore"],a:0,e:"مقابلة."},
    {t:"fix",q:"Although it was expensive, but I bought it.",a:["although it was expensive, i bought it","although it was expensive i bought it"],e:"احذف but."},
    {t:"fix",q:"Despite he studied hard, he failed.",a:["although he studied hard, he failed","despite studying hard, he failed","even though he studied hard, he failed"],e:"despite + ing."}
  ]},
{ id:"wish", lvl:"B2", t:"Wish & regrets", ar:"التمني والندم",
  body:`<ul><li><b>wish + ماضٍ</b>: تمنٍّ عن الحاضر: I wish I <b>spoke</b> better English. I wish I <b>were</b> taller.</li>
<li><b>wish + had + pp</b>: ندم على الماضي: I wish I <b>had studied</b> harder.</li>
<li><b>wish + would</b>: انزعاج من سلوك شخص: I wish you <b>would</b> stop talking.</li>
<li><b>If only</b> = نفس wish لكن أقوى: If only I had listened!</li>
<li><b>should have + pp</b>: I <b>should have</b> left earlier.</li></ul>`,
  mistakes:[["I wish I can speak French.","I wish I could speak French.","wish + could."],["I wish I studied harder last year.","I wish I had studied harder last year.","ماضٍ → had studied."]],
  ex:[["I wish I had more free time.","أتمنى لو كان لدي وقت فراغ أكثر."],["I wish I had started learning English earlier.","أتمنى لو بدأت تعلم الإنجليزية أبكر."],["If only I could see my family more often.","ليتني أرى عائلتي أكثر."],["I should have taken the job.","كان يجب أن أقبل الوظيفة."]],
  quiz:[
    {t:"gap",q:"I wish I ___ (live) closer to the sea.",a:["lived"],e:"حاضر → ماضٍ"},
    {t:"gap",q:"I wish I ___ (not / say) that yesterday.",a:["hadn't said","had not said"],e:"ندم ماضٍ."},
    {t:"mc",q:"I wish I ___ fly.",o:["can","could"],a:1,e:"could."},
    {t:"fix",q:"I wish I have a car.",a:["i wish i had a car"],e:"had."}
  ]},
{ id:"used", lvl:"B2", t:"used to / be used to / get used to", ar:"العادة الماضية والتعوّد",
  body:`<ul><li><b>used to + مصدر</b>: عادة في الماضي انتهت: I <b>used to swim</b> in the Euphrates as a child.</li>
<li><b>be used to + ing/اسم</b>: معتاد على: I'm <b>used to waking</b> up early.</li>
<li><b>get used to + ing/اسم</b>: يتعود تدريجياً: I'm <b>getting used to</b> the cold weather.</li></ul>
<p>💡 ممتاز في IELTS لمقارنة الماضي بالحاضر: «People used to write letters, whereas now...».</p>`,
  mistakes:[["I am used to wake up early.","I am used to waking up early.","be used to + ing."],["I use to play football.","I used to play football.","used بـ d."]],
  ex:[["I used to swim in the Euphrates when I was a child.","كنت أسبح في الفرات عندما كنت طفلاً."],["People used to write letters; now they send messages.","كان الناس يكتبون رسائل؛ الآن يرسلون رسائل نصية."],["I'm still getting used to the German winter.","ما زلت أتعود على الشتاء الألماني."],["She isn't used to driving on the left.","هي غير معتادة على القيادة على اليسار."]],
  quiz:[
    {t:"mc",q:"When I was young, I ___ play outside all day.",o:["used to","am used to"],a:0,e:"عادة ماضية."},
    {t:"mc",q:"I've lived here for years, so I'm used to ___ the noise.",o:["hear","hearing"],a:1,e:"be used to + ing."},
    {t:"gap",q:"It took me months to get used to ___ (speak) German.",a:["speaking"],e:"get used to + ing"},
    {t:"fix",q:"I didn't used to like coffee.",a:["i didn't use to like coffee"],e:"didn't use to."}
  ]},
{ id:"inv", lvl:"C1", t:"Emphasis: cleft sentences & inversion", ar:"التوكيد والقلب (Band 8)",
  body:`<p>تراكيب تُظهر <b>مدى قواعدي متقدم</b> — استعمل واحداً أو اثنين في كل امتحان (لا تبالغ!).</p>
<ul><li><b>What I like most is...</b>: What I love about Deir ez-Zor <b>is</b> its people.</li>
<li><b>It was ... that ...</b>: <b>It was</b> my teacher <b>who</b> inspired me.</li>
<li><b>Not only ... but also</b> (مع قلب): <b>Not only is</b> it cheap, <b>but</b> it's <b>also</b> healthy.</li>
<li><b>Rarely / Never / Seldom</b> + قلب: <b>Rarely do</b> people walk in this city.</li>
<li><b>Had I known</b> = If I had known: <b>Had I known</b>, I would have come.</li>
<li><b>The reason why ... is that ...</b></li></ul>`,
  mistakes:[["Not only it is cheap...","Not only is it cheap...","قلب بعد Not only."],["Rarely people go there.","Rarely do people go there.","قلب بعد Rarely."]],
  ex:[["What I enjoy most about my job is helping people.","أكثر ما أستمتع به في عملي هو مساعدة الناس."],["It was my grandmother who taught me to cook.","جدتي هي من علمتني الطبخ."],["Never have I seen such a beautiful sunset.","لم أرَ أبداً غروباً بهذا الجمال."],["Had I known about the traffic, I would have taken the train.","لو عرفت بالزحمة لأخذت القطار."]],
  quiz:[
    {t:"mc",q:"Not only ___ fast, but it's also cheap.",o:["it is","is it"],a:1,e:"قلب."},
    {t:"mc",q:"Rarely ___ such kindness.",o:["I have seen","have I seen"],a:1,e:"قلب."},
    {t:"gap",q:"___ I known, I would have helped. (كلمة واحدة)",a:["had"],e:"Had I known."},
    {t:"order",w:["most","What","is","I","the","people","like"],a:"What I like most is the people",e:"Cleft sentence."}
  ]},
{ id:"acad", lvl:"C1", t:"Academic style for Writing", ar:"الأسلوب الأكاديمي للكتابة",
  body:`<p>للحصول على 7+ في Writing:</p>
<ul><li><b>لا اختصارات</b>: don't → do not، it's → it is.</li>
<li><b>تجنب I think كثيراً</b>: استعمل It can be argued that... / It is clear that... (إلا في مقالات الرأي: In my view, I firmly believe...).</li>
<li><b>Nominalisation (تحويل الفعل لاسم)</b>: Prices increased sharply → There was a sharp <b>increase</b> in prices. People use cars more → The growing <b>use</b> of cars...</li>
<li><b>التحوّط (Hedging)</b>: لا تقل everyone/always: استعمل <b>many</b> people, <b>tend to</b>, <b>are likely to</b>, <b>to some extent</b>.</li>
<li><b>تجنب</b>: a lot of → a large number of / a significant amount of. get → obtain/become. big → significant/considerable. bad → detrimental/harmful.</li></ul>`,
  mistakes:[["Everyone thinks that technology is bad.","Many people believe that technology can be harmful.","تحوّط وكلمات دقيقة."],["It's got a lot of problems.","It has a number of drawbacks.","رسمي."],["Things got better.","The situation improved considerably.","دقة."]],
  ex:[["There has been a significant increase in remote working.","حدثت زيادة كبيرة في العمل عن بعد."],["Young people tend to spend more time online.","يميل الشباب لقضاء وقت أطول على الإنترنت."],["It can be argued that education should be free.","يمكن القول إن التعليم يجب أن يكون مجانياً."],["This policy is likely to have a detrimental effect.","من المرجح أن يكون لهذه السياسة أثر ضار."]],
  quiz:[
    {t:"mc",q:"Which is more academic?",o:["Lots of people think it's bad.","A large number of people consider it harmful."],a:1,e:"رسمي ودقيق."},
    {t:"mc",q:"Choose the nominalised form: 'Unemployment rose sharply.'",o:["There was a sharp rise in unemployment.","Unemployment went up a lot."],a:0,e:"rise كاسم."},
    {t:"mc",q:"Which shows hedging?",o:["All children love games.","Children tend to enjoy games."],a:1,e:"tend to."},
    {t:"fix",q:"It's clear that kids don't read enough.",a:["it is clear that children do not read enough"],e:"بدون اختصارات + children."}
  ]},
{ id:"arab", lvl:"B1", t:"Top mistakes of Arabic speakers", ar:"أشهر أخطاء العرب في الإنجليزية",
  body:`<p>هذه الأخطاء تأتي من <b>نقل قواعد العربية</b> للإنجليزية. الممتحن يلاحظها فوراً — تخلّص منها!</p>
<ol><li><b>حذف فعل be</b>: ❌ He very tired → ✅ He <b>is</b> very tired.</li>
<li><b>تكرار الضمير بعد الموصول</b>: ❌ The car that I bought it → ✅ The car that I bought.</li>
<li><b>تكرار الفاعل</b>: ❌ My brother he works... → ✅ My brother works...</li>
<li><b>ترتيب الصفة</b>: ❌ a car red → ✅ a red car (الصفة قبل الاسم).</li>
<li><b>the مع العام</b>: ❌ The education is important → ✅ Education is important.</li>
<li><b>جمع غير المعدود</b>: ❌ informations, advices, furnitures.</li>
<li><b>he/she للأشياء</b>: ❌ The city, she is beautiful → ✅ It is beautiful.</li>
<li><b>جمع الصفة</b>: ❌ They are goods students → ✅ good students.</li>
<li><b>السؤال بدون do</b>: ❌ You like it? (مقبول بالكلام العامي فقط) → ✅ Do you like it?</li>
<li><b>جمل طويلة جداً بـ and</b>: قسّمها بجمل واضحة وأدوات ربط متنوعة.</li></ol>`,
  mistakes:[["My father he is a teacher.","My father is a teacher.","لا تكرر الفاعل."],["I have a car black.","I have a black car.","الصفة قبل الاسم."],["The houses are bigs.","The houses are big.","الصفة لا تُجمع."]],
  ex:[["Education is the key to success.","التعليم مفتاح النجاح."],["I bought a new laptop last week.","اشتريت لابتوب جديداً الأسبوع الماضي."],["The city is very beautiful in spring.","المدينة جميلة جداً في الربيع."],["The people I met there were very kind.","الناس الذين قابلتهم هناك كانوا لطفاء جداً."]],
  quiz:[
    {t:"fix",q:"My mother she cooks very well.",a:["my mother cooks very well"],e:"لا تكرار."},
    {t:"fix",q:"The house which I live in it is old.",a:["the house which i live in is old","the house that i live in is old","the house i live in is old"],e:"احذف it."},
    {t:"fix",q:"She is a girl clever.",a:["she is a clever girl"],e:"الصفة قبل الاسم."},
    {t:"fix",q:"They are very kinds people.",a:["they are very kind people"],e:"لا جمع للصفة."},
    {t:"fix",q:"The technology changed our life.",a:["technology has changed our lives","technology changed our lives","technology has changed our life","technology changed our life"],e:"بدون the للعام."},
    {t:"fix",q:"Germany, she is a rich country.",a:["germany is a rich country"],e:"لا she للدولة ولا تكرار."}
  ]}
];
