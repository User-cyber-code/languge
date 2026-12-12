/* =========================================================
   معسكر 7 أيام: لفظ ومحادثة مثل الناطقين (Native-like Bootcamp)
   كل يوم: جدول زمني + درس "سر الناطقين" + تمارين نطق مقيّمة + Shadowing + محادثة + تحدي كلام حر مسجّل
   ========================================================= */
const WEEK = [
{ d:1, t:"الإيقاع: الإنجليزية لغة «نبضات»", goal:"تتكلم بإيقاع إنجليزي: كلمات المعنى قوية، والكلمات الصغيرة ضعيفة وسريعة.",
  secret:`<p>العربي يلفظ <b>كل مقطع بنفس القوة</b> تقريباً. الإنجليزي لا! الإنجليزية <b>Stress-timed</b>: الكلمات المهمة (أسماء، أفعال، صفات، نفي) تُقال <b>بقوة وبطء</b>، والكلمات الصغيرة (to, a, the, of, and, can, for, at) تُقال <b>ضعيفة وسريعة</b> وحركتها تصبح شوا /ə/.</p>
<table><tr><th>الكلمة</th><th>قوية (نادراً)</th><th>ضعيفة (في الكلام)</th></tr>
<tr><td>to</td><td>/tuː/</td><td><b>/tə/</b> «تَ»</td></tr><tr><td>and</td><td>/ænd/</td><td><b>/ən/</b> «اِن»</td></tr>
<tr><td>can</td><td>/kæn/</td><td><b>/kən/</b> «كِن»</td></tr><tr><td>of</td><td>/ɒv/</td><td><b>/əv/</b> «اِف»</td></tr>
<tr><td>for</td><td>/fɔː/</td><td><b>/fə/</b> «فِ»</td></tr><tr><td>you</td><td>/juː/</td><td><b>/jə/</b> «يِ»</td></tr></table>
<p>🥁 <b>التمرين السحري</b>: اضرب على الطاولة مع كل كلمة قوية فقط: «I <b>WANT</b> to <b>GO</b> to the <b>BEACH</b>» = 3 ضربات، والباقي ينزلق بينها.</p>`,
  drills:[["I want to go to the beach.","3 نبضات: WANT · GO · BEACH"],["A cup of tea and a piece of cake.","cuppa tea ən a piece ə cake"],["I can speak a bit of German.","كِن — لا تقل كان"],["What do you want for dinner?","wha-də-yə want fə dinner"],["It's one of the best places in the city.","wun-əv-thə best"],["I'm going to the shop to get some bread.","tə tə — ضعيفة"]],
  shadow:"I usually wake up at seven, have a quick cup of coffee, and check my phone. Then I get ready for work and try to leave the house by eight. On the way, I listen to a podcast to improve my English.",
  dialogs:["routine","coffee","aboutme"],
  expr:[["How's it going?","كيف الأحوال؟ (أطبع من How are you)"],["Not bad, you?","مش بطال، وأنت؟"],["Nice to meet you!","تشرفنا"],["Same here.","وأنا كذلك"]],
  challenge:"Talk about your daily routine for one minute. Use 'usually', 'then', 'after that'.", challengeAr:"احكِ عن روتينك اليومي لدقيقة." },

{ d:2, t:"الوصل (Linking): الكلمات تلتصق ببعضها", goal:"تتوقف عن لفظ الكلمات منفصلة؛ الجملة تصير «كلمة طويلة واحدة».",
  secret:`<p>الناطق لا يقول «turn ‑ it ‑ off» بل <b>«tur‑ni‑toff»</b>. ثلاث قواعد تغطي 90% من الوصل:</p>
<ol><li><b>ساكن + حركة</b> → الساكن ينتقل للكلمة التالية: <b>turn it off</b> = tur‑ni‑toff، <b>pick it up</b> = pi‑ki‑tup، <b>an apple</b> = a‑napple.</li>
<li><b>حركة + حركة</b> → نضيف صوت /w/ أو /j/ صغير: <b>go_(w)_away</b>، <b>I_(j)_am</b>، <b>do_(w)_it</b>، <b>the_(j)_end</b>.</li>
<li><b>نفس الساكن مرتين</b> → يُلفظ مرة واحدة أطول: <b>big_game</b>، <b>bad_day</b>، <b>nice_seat</b>.</li></ol>
<p>⚠️ <b>أكبر خطأ عربي</b>: وضع همزة قبل كل كلمة تبدأ بحرف علة: «turn ءit ءoff». احذف الهمزة!</p>`,
  drills:[["Turn it off, please.","tur-ni-toff"],["Can I have an apple?","ca-nai-ha-va-napple"],["Pick it up and put it on the table.","pi-ki-tu-pən-pu-ti-ton"],["Go away and do it again.","go-w-away, do-w-it"],["I am so excited about it!","I-y-am, a-bou-tit"],["It was a bad day for everyone.","bad_day مرة واحدة"],["Not at all.","no-ta-tall"]],
  shadow:"Last weekend I went out with a couple of old friends. We walked along the river, had an amazing dinner at an Italian place, and ended up talking about it all night.",
  dialogs:["plans","restaurant","catchup"],
  expr:[["What are you up to?","شو عم تعمل؟ / شو خططك؟"],["Let's catch up soon.","خلينا نلتقي قريباً"],["I'm up for it!","أنا موافق/جاهز"],["Sounds good!","حلو، تمام"]],
  challenge:"Describe what you did last weekend. Link your words — no pauses between them!", challengeAr:"احكِ عن عطلة نهاية الأسبوع الماضية." },

{ d:3, t:"الاختزال: gonna, wanna, gotta, lemme", goal:"تفهم الكلام السريع في الأفلام، وتستعمل الاختصارات الطبيعية في الكلام العامي.",
  secret:`<p>في الكلام اليومي (وليس الكتابة الرسمية!) يختزل الناطقون:</p>
<table><tr><th>الأصل</th><th>الكلام</th></tr>
<tr><td>going to</td><td><b>gonna</b></td></tr><tr><td>want to</td><td><b>wanna</b></td></tr><tr><td>have got to</td><td><b>gotta</b></td></tr>
<tr><td>let me</td><td><b>lemme</b></td></tr><tr><td>give me</td><td><b>gimme</b></td></tr><tr><td>kind of / sort of</td><td><b>kinda / sorta</b></td></tr>
<tr><td>did you</td><td><b>didja</b> /dɪdʒə/</td></tr><tr><td>would you</td><td><b>wouldja</b> /wʊdʒə/</td></tr><tr><td>what are you</td><td><b>whatcha</b></td></tr>
<tr><td>I don't know</td><td><b>I dunno</b></td></tr><tr><td>out of</td><td><b>outta</b></td></tr></table>
<p>💡 <b>الاختصارات الأساسية إجبارية</b> للطلاقة: I'm, you're, it's, don't, can't, won't, I'll, I'd, I've, there's. من يقول «I am not going to do it» يبدو كالروبوت؛ قل <b>«I'm not gonna do it»</b>.</p>
<p>⚠️ في IELTS Writing: ممنوع. في Speaking: gonna/wanna مقبولة باعتدال.</p>`,
  drills:[["I'm gonna call you later.","gonna"],["Do you wanna grab a coffee?","wanna grab"],["I gotta go, sorry!","gotta"],["Lemme think about it.","lemme"],["Did you see that?","didja"],["What are you doing tonight?","whatcha doing"],["I don't know, it's kinda weird.","I dunno, kinda"],["Would you like some help?","wouldja"]],
  shadow:"I dunno, I'm kinda tired today. I was gonna go to the gym, but I think I'm just gonna stay home, order some food and watch a movie. Wanna join me?",
  dialogs:["invite","movie","party"],
  expr:[["I'm gonna head out.","أنا رايح/طالع"],["No worries!","ولا يهمك"],["My bad.","غلطتي"],["I'm down!","أنا معك/موافق"]],
  challenge:"Tell a friend your plans for tonight and invite them. Use gonna, wanna and contractions.", challengeAr:"اعزم صديقاً واحكِ خططك المسائية." },

{ d:4, t:"الـ T الأمريكية والأصوات الصعبة", goal:"تلفظ water / better / button مثل الأمريكي، وتنظف TH و P و V.",
  secret:`<p>الـ T في الإنجليزية الأمريكية لها 4 أشكال:</p>
<ol><li><b>Flap T</b> (تصبح مثل «د/ر» سريعة) بين حركتين: <b>water</b> = «وادِر»، <b>better</b> = «بِدِر»، <b>a lot of</b> = «ألادَف»، <b>get it</b> = «گِدِت».</li>
<li><b>Glottal stop</b> (توقف في الحنجرة) قبل n: <b>button</b> = «بَ‑ن»، <b>certain</b>، <b>mountain</b>.</li>
<li><b>T صامتة</b> بعد n: <b>internet</b> = «إنِرنِت»، <b>twenty</b> = «تْوِني»، <b>wanted</b> = «وانِد».</li>
<li><b>T عادية</b> في بداية الكلمة أو مقطع منبور: <b>t</b>ime, at<b>t</b>ack.</li></ol>
<p>🔁 مراجعة سريعة: <b>TH</b> اللسان بين الأسنان (think, this) — <b>P</b> نفخة هواء (people) — <b>V</b> الأسنان على الشفة السفلى (very).</p>`,
  drills:[["Can I get a glass of water?","flap: wadder, gedda"],["It's getting better and better.","gedding, bedder"],["Put it on the internet.","pudi-don, innernet"],["I need to press the button.","glottal: bu'n"],["There are twenty people in the party.","twenny, people, pardy"],["I think this is the third time.","TH × 4"],["Very good, thank you very much.","V ≠ F, TH"]],
  shadow:"I've been waiting for a better opportunity for a long time. I'm not gonna lie, it's been a little bit difficult, but I think things are getting better. I'm putting a lot of effort into it.",
  dialogs:["meeting","client","salary"],
  expr:[["I'm not gonna lie...","بصراحة..."],["It's a little bit tricky.","شوي معقدة"],["That's a good point.","نقطة حلوة"],["Let's figure it out.","خلينا نحلها"]],
  challenge:"Talk about your job or studies: what's getting better and what's difficult?", challengeAr:"احكِ عن عملك أو دراستك: شو عم يتحسن وشو صعب." },

{ d:5, t:"اللحن والمشاعر (Intonation)", goal:"صوتك يعبّر عن المشاعر: اهتمام، مفاجأة، تعاطف — مش صوت روبوت.",
  secret:`<p>المعنى في الإنجليزية لا يأتي من الكلمات فقط بل من <b>اللحن</b>:</p>
<ul><li>↘ <b>هابط</b>: جمل خبرية وأسئلة wh: «Where do you <b>live</b>↘?»</li>
<li>↗ <b>صاعد</b>: أسئلة نعم/لا: «Are you <b>ready</b>↗?» — وعدم الإكمال في القوائم: «apples↗, bananas↗, and oranges↘».</li>
<li>🎭 <b>نقل التشديد يغيّر المعنى</b>: «<b>I</b> didn't say she stole it» (شخص آخر قالها) ↔ «I didn't say she <b>stole</b> it» (قلت إنها استعارته).</li>
<li>😮 <b>ردود الفعل</b> تحتاج مدى صوتي واسع: «<b>Really</b>?!» «Oh <b>no</b>!» «That's <b>amazing</b>!» — العرب يقولونها بنبرة مسطحة فتبدو باردة.</li></ul>
<p>💡 بالغ في اللحن أثناء التمرين ×2 — في الحقيقة سيبدو طبيعياً.</p>`,
  drills:[["Really? That's amazing!","↗ ثم ↘ بحماس"],["Oh no, I'm so sorry to hear that.","تعاطف: صوت أخفض"],["Are you serious?","↗ مفاجأة"],["Where are you from?","↘ wh-question"],["Do you like it here?","↗ yes/no"],["I'd like apples, bananas and oranges.","↗ ↗ ↘"],["I didn't say SHE stole it.","التشديد على SHE"],["You're coming tonight, aren't you?","↘ متأكد / ↗ تسأل فعلاً"]],
  shadow:"Oh my God, you won't believe what happened today! I was on the bus, and guess who I saw? My old teacher from school! I haven't seen her in ten years. It was so nice to see her again.",
  dialogs:["feelings","sorry","advice"],
  expr:[["No way!","مستحيل! (مفاجأة)"],["That's awesome!","رائع!"],["Oh, that's a shame.","يا خسارة"],["I know, right?","صح، مش هيك؟"]],
  challenge:"Tell a surprising or funny story that happened to you. Use your voice to show emotion!", challengeAr:"احكِ قصة مفاجئة أو مضحكة صارت معك — بمشاعر!" },

{ d:6, t:"كلام الناطقين: عبارات وحشو ذكي وأفعال مركبة", goal:"تستخدم العبارات الجاهزة التي يقولها الناطقون فعلاً بدل الترجمة من العربي.",
  secret:`<p>الناطق لا يبني كل جملة من الصفر؛ يستعمل <b>«قطع جاهزة» (chunks)</b>. احفظها كاملة مع لحنها:</p>
<ul><li><b>كسب الوقت بذكاء</b> (بدل «ءءء»): Well..., Let me see..., How can I put it..., The thing is..., To be honest...</li>
<li><b>إظهار الاستماع</b>: Right. / I see. / Fair enough. / That makes sense. / Exactly!</li>
<li><b>التلطيف</b>: kind of, a bit, I guess, I'd say, sort of — «It's a bit expensive» أطبع من «It's expensive».</li>
<li><b>أفعال مركبة (Phrasal verbs)</b> بدل الكلمات الرسمية: find out (discover)، come up with (invent)، put off (postpone)، figure out (understand)، run out of (finish)، get along with (have a good relationship).</li></ul>
<p>⚠️ <b>ترجمات عربية خاطئة</b>: «I opened the light» ❌ → «I turned on the light» ✅ | «Close the TV» ❌ → «Turn off the TV» ✅ | «I will do a shower» ❌ → «I'll take a shower» ✅ | «Make a party» ❌ → «Throw a party» ✅</p>`,
  drills:[["Well, the thing is, I'm not really sure.","حشو ذكي"],["To be honest, it's a bit expensive.","تلطيف"],["That makes sense. Fair enough.","استماع"],["I need to figure out what to do.","figure out"],["We've run out of milk.","run out of"],["Let's put it off until next week.","put off"],["I get along with my colleagues.","get along with"],["Can you turn off the TV and turn on the light?","turn on/off"]],
  shadow:"Well, to be honest, I wasn't sure about moving here at first. The thing is, I didn't know anyone. But I kind of got used to it, and now I get along really well with my neighbours. I guess it just takes time.",
  dialogs:["neighbor","roommate","complain"],
  expr:[["It's not a big deal.","مش مشكلة كبيرة"],["I'm on my way.","أنا بالطريق"],["Take your time.","خذ وقتك"],["It's up to you.","على راحتك / القرار إلك"]],
  challenge:"Give your opinion: is it better to live in a big city or a small town? Use 'to be honest', 'the thing is', 'I guess'.", challengeAr:"رأيك: المدينة الكبيرة أفضل أم البلدة الصغيرة؟" },

{ d:7, t:"الطلاقة الكاملة: فكّر بالإنجليزي", goal:"تتكلم دقيقتين دون توقف، تجمع كل ما تعلمته، وتقارن نفسك باليوم الأول.",
  secret:`<p>اليوم نجمع كل شيء. ثلاث تقنيات يستعملها مدربو اللهجة:</p>
<ol><li><b>تقنية 4‑3‑2</b>: احكِ نفس القصة 3 مرات: في 4 دقائق ← ثم 3 ← ثم 2. الدماغ يصبح أسرع وأطلق في كل مرة.</li>
<li><b>Shadowing المتقدم</b>: شغّل الفقرة واتكلم <b>معها في نفس اللحظة</b> (وليس بعدها) — قلّد اللحن والسرعة والتوقفات حتى لو لم تفهم كل كلمة.</li>
<li><b>التفكير بالإنجليزي</b>: طوال اليوم صف ما تفعله في رأسك: «I'm making tea. I'm gonna check my email...». هذا يقتل الترجمة من العربي.</li></ol>
<p>🏆 <b>بعد الأسبوع</b>: استمر 20 دقيقة يومياً (Shadowing + محادثة واحدة + تحدي دقيقة). الوصول لطلاقة قريبة من الناطق يحتاج أشهراً من الممارسة اليومية — هذا الأسبوع وضعك على الطريق الصحيح.</p>`,
  drills:[["I'm from Deir ez-Zor, a city on the Euphrates in Syria.","وصل + نبر"],["What I love about it is the people and the river.","cleft + linking"],["I've been learning English for a while, and it's getting better.","flap T + linking"],["To be honest, I didn't think I could do it, but here I am!","لحن + chunks"],["Let me tell you a little bit about myself.","lemme, liddle bit"]],
  shadow:"Let me tell you a little bit about myself. I'm from Deir ez-Zor, a city on the Euphrates in eastern Syria. What I love most about it is the people — they're incredibly generous. These days I'm living in Germany, and to be honest, it wasn't easy at first. But I've been working really hard on my English, and I can feel it's getting better every single day.",
  dialogs:["aboutme","goals","firstday"],
  expr:[["Long story short...","باختصار..."],["At the end of the day...","بالنهاية..."],["It was totally worth it.","كان يستاهل"],["I'm really proud of myself.","فخور بنفسي"]],
  challenge:"Introduce yourself for two minutes: where you're from, your life now, and your goals. Compare with Day 1!", challengeAr:"عرّف بنفسك دقيقتين: من وين، حياتك الآن، أهدافك. وقارن مع اليوم الأول!" }
];
const WEEK_BLOCKS = [
  ["🌅", "إحماء الفم والأصوات", 10, "#/pron/twist", "جمل صعبة اللفظ (Tongue twisters) بسرعة متصاعدة"],
  ["🔑", "سر الناطقين + تمارين النطق", 25, "", "اقرأ الشرح ثم قل كل جملة حتى 85%+"],
  ["🎧", "Shadowing", 15, "", "اسمع الفقرة، ثم تكلم معها في نفس الوقت 5 مرات"],
  ["💬", "محادثات (Role-play)", 20, "", "العب دورك في المحادثات المقترحة بسرعة طبيعية"],
  ["⚡", "عبارات اليوم", 5, "", "احفظ العبارات واستعملها اليوم مرتين على الأقل"],
  ["🎙", "تحدي الكلام الحر", 10, "", "سجّل نفسك وحلّل الطلاقة"],
  ["🌙", "انغماس مسائي", 15, "", "فيلم/مسلسل/بودكاست بالإنجليزي مع ترجمة إنجليزية — كرر 5 جمل أعجبتك"]
];

let WK = { rec: null, timer: null };
function weekCleanup() { clearInterval(WK.timer); if (WK.rec) { try { WK.rec.abort(); } catch (e) {} WK.rec = null; } }
const wkDone = (d, i) => !!(P.week && P.week[d + "-" + i]);
function dlgTitle(id) { const d = DATA.en.dialogs.find(x => x.id === id); return d ? d.t : id; }

function renderWeek(day) {
  P.week = P.week || {}; P.weekRec = P.weekRec || {};
  const D = day && WEEK.find(w => w.d === +day);
  if (D) return weekDay(D);
  const total = WEEK.length * WEEK_BLOCKS.length, done = Object.values(P.week).filter(Boolean).length;
  const cur = (WEEK.find(w => WEEK_BLOCKS.some((_, i) => !wkDone(w.d, i))) || WEEK[6]).d;
  main().innerHTML = `
    <div class="lhead"><div><span class="flag big">🚀</span><h1>معسكر 7 أيام: لفظ ومحادثة مثل الناطقين <small>Native-like Speaking Bootcamp</small></h1></div><label class="vsel">الصوت: <select id="voiceSel" data-l="en"></select></label></div>
    <div class="explain">برنامج مكثف <b>ساعة و40 دقيقة يومياً</b> يركز على ما يجعلك تبدو <b>ناطقاً</b> وليس فقط «صحيحاً»: الإيقاع، الوصل، الاختزال، الـ T الأمريكية، اللحن، والعبارات الجاهزة. كل يوم فيه <b>جدول زمني</b>، <b>تمارين نطق يقيّمها الموقع</b>، <b>Shadowing</b>، <b>محادثات</b>، و<b>تحدي كلام حر مسجّل</b> تقارن فيه تقدمك من يوم لآخر.
      <div class="prog"><div class="bar"><i style="width:${done / total * 100}%"></i></div><span>${done}/${total} مهمة</span></div></div>
    <div class="explain warnbox">💪 <b>كن واقعياً</b>: خلال أسبوع ستلاحظ <b>قفزة واضحة</b> في الوضوح والطلاقة والثقة. أما لفظ الناطق الكامل فيأتي بالاستمرار اليومي بعد الأسبوع — البرنامج يعطيك الأدوات والعادة.</div>
    <h3 class="sub">🗓 الجدول اليومي (نفسه كل يوم، والمحتوى يتغير)</h3>
    <div class="bandtbl"><table><tr><th></th><th>النشاط</th><th>الوقت</th><th>ماذا تفعل</th></tr>${WEEK_BLOCKS.map(b => `<tr><td>${b[0]}</td><td><b>${b[1]}</b></td><td>${b[2]} د</td><td>${b[4]}</td></tr>`).join("")}<tr><td></td><td><b>المجموع</b></td><td><b>${WEEK_BLOCKS.reduce((x, b) => x + b[2], 0)} د</b></td><td>يمكن تقسيمها: صباحاً (🌅🔑🎧) ومساءً (💬⚡🎙🌙)</td></tr></table></div>
    <h3 class="sub">📅 الأيام السبعة</h3>
    <div class="plan">${WEEK.map(w => { const n = WEEK_BLOCKS.filter((_, i) => wkDone(w.d, i)).length; const r = P.weekRec[w.d];
      return `<a class="day ${w.d === cur ? "cur" : ""} ${n === WEEK_BLOCKS.length ? "complete" : ""}" href="#/week/${w.d}"><div class="day-h"><span class="dn">اليوم ${w.d}</span><span class="dp">${n}/${WEEK_BLOCKS.length}</span></div><h3>${esc(w.t)}</h3><p class="muted">${esc(w.goal)}</p>${r ? `<small>🎙 ${r.wpm} كلمة/د · ${r.n} كلمة</small>` : ""}</a>`; }).join("")}</div>
    ${Object.keys(P.weekRec).length > 1 ? weekProgress() : ""}
    <div class="hero-cta"><a class="btn primary big" href="#/week/${cur}">ابدأ اليوم ${cur} ←</a></div>`;
  fillVoiceSelect();
}
function weekProgress() {
  const ds = Object.keys(P.weekRec).map(Number).sort((a, b) => a - b), f = P.weekRec[ds[0]], l = P.weekRec[ds[ds.length - 1]];
  const row = (n, a, b, good) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td class="${good ? "yes" : "no"}">${good ? "⬆ تحسّن" : "—"}</td></tr>`;
  return `<h3 class="sub">📈 تقدمك في تحدي الكلام الحر (اليوم ${ds[0]} ← اليوم ${ds[ds.length - 1]})</h3><div class="bandtbl"><table><tr><th>المقياس</th><th>البداية</th><th>الآن</th><th></th></tr>
    ${row("السرعة (كلمة/دقيقة)", f.wpm, l.wpm, l.wpm > f.wpm)}${row("عدد الكلمات", f.n, l.n, l.n > f.n)}${row("كلمات مختلفة", f.uniq, l.uniq, l.uniq > f.uniq)}${row("حشو (um/uh)", f.fillers, l.fillers, l.fillers < f.fillers)}${row("وضوح اللفظ (ثقة التعرف)", f.clar + "%", l.clar + "%", l.clar > f.clar)}</table></div>`;
}
function weekDay(D) {
  const blk = (i, inner) => { const b = WEEK_BLOCKS[i]; return `<section class="wblock ${wkDone(D.d, i) ? "done" : ""}"><div class="wb-h"><span class="wb-ic">${b[0]}</span><h3>${b[1]} <small>${b[2]} دقيقة</small></h3><label class="opt"><input type="checkbox" data-week="${D.d}-${i}" ${wkDone(D.d, i) ? "checked" : ""}> أنجزت</label></div><p class="muted">${b[4]}</p>${inner}</section>`; };
  const nx = WEEK.find(w => w.d === D.d + 1);
  main().innerHTML = `
    <a class="back" href="#/week">→ المعسكر</a>
    <div class="lhead"><div><span class="flag big">${D.d}</span><h1>اليوم ${D.d}: ${esc(D.t)}</h1></div><label class="vsel">الصوت: <select id="voiceSel" data-l="en"></select></label></div>
    <div class="explain">🎯 <b>هدف اليوم:</b> ${esc(D.goal)}</div>
    ${blk(0, `<a class="btn" href="#/pron/twist">🌀 افتح جمل الإحماء</a> <a class="btn" href="#/pron/chart">🔤 خريطة الأصوات</a>`)}
    ${blk(1, `<div class="gbody explain">${D.secret}</div><div class="list">${D.drills.map(x => item(x[0], "en", x[1])).join("")}</div>`)}
    ${blk(2, `<div class="shadow" dir="ltr">${esc(D.shadow)}</div>
      <div class="ie-ctrl"><button class="btn primary" data-act="wk-shadow" data-r="1">▶ سرعة طبيعية</button><button class="btn" data-act="wk-shadow" data-r=".75">🐢 أبطأ</button><button class="btn" data-act="wk-stop">⏹</button><span class="muted">المرة 1–2: اسمع فقط · 3–4: تكلم معه · 5: سجّل نفسك 👇</span></div>
      <div class="list">${item(D.shadow, "en", "سجّل الفقرة كاملة وقارن")}</div>`)}
    ${blk(3, `<div class="cards">${D.dialogs.map(id => `<a class="card" href="#/lang/en/dialog/${id}"><h3>💬 ${esc(dlgTitle(id))}</h3><small>العب الدورين، ثم دورك فقط</small></a>`).join("")}</div>`)}
    ${blk(4, `<div class="list">${D.expr.map(x => item(x[0], "en", x[1], { cls: "sm" })).join("")}</div>`)}
    ${blk(5, `<div class="cue" dir="ltr"><b>${esc(D.challenge)}</b></div><p>${esc(D.challengeAr)} — تكلم <b>دقيقة على الأقل</b> بدون توقف. لا تقلق من الأخطاء.</p>
      <div class="ie-ctrl"><button class="btn primary" data-act="wk-rec">🎙 ابدأ التسجيل</button><span class="timer" id="wkT">0:00</span></div>
      <div id="wkOut">${P.weekRec[D.d] ? `<p class="muted">آخر نتيجة: ${P.weekRec[D.d].wpm} كلمة/دقيقة · ${P.weekRec[D.d].n} كلمة · حشو ${P.weekRec[D.d].fillers}</p>` : ""}</div>`)}
    ${blk(6, `<ul class="tasks plain"><li>🎬 مسلسلات مناسبة: <b>Friends</b>، <b>Modern Family</b>، <b>The Office</b> — بترجمة <b>إنجليزية</b> وليس عربية</li><li>🎧 بودكاست: <b>6 Minute English</b> (BBC)، <b>All Ears English</b></li><li>✍️ اكتب 5 جمل أعجبتك والصقها في <a href="#/free">التمرين الحر</a> وتدرب عليها</li></ul>`)}
    <div class="ie-ctrl lnav"><a class="btn" href="#/week">📅 كل الأيام</a>${nx ? `<a class="btn primary" href="#/week/${nx.d}">اليوم ${nx.d} ←</a>` : ""}</div>`;
  fillVoiceSelect();
}
async function wkShadow(text, rate) {
  speechSynthesis.cancel(); const sents = text.match(/[^.!?]+[.!?]/g) || [text];
  WK.shadowing = true;
  for (const s of sents) { if (!WK.shadowing) break; await speak(s.trim(), "en", (P.rate || 1) * rate); await sleep(250); }
  WK.shadowing = false;
}
function wkRecord(btn) {
  const out = $("#wkOut");
  if (WK.rec) { // stop
    const rec = WK.rec; WK.rec = null; clearInterval(WK.timer); btn.textContent = "🎙 ابدأ التسجيل"; out.innerHTML = `<p class="muted">⏳ جارِ التحليل...</p>`;
    rec.stop().then(r => {
      if (r.error) { out.innerHTML = `<div class="warn">🎤 اسمح للموقع باستخدام الميكروفون.</div>`; return; }
      const a = analyzeText(r.text), mins = Math.max(r.secs, 1) / 60, wpm = Math.round(a.n / mins);
      const clar = r.confs.length ? Math.round(100 * r.confs.reduce((x, y) => x + y, 0) / r.confs.length) : 0;
      const day = +location.hash.split("/")[2];
      const chunks = ["to be honest", "the thing is", "i guess", "kind of", "kinda", "gonna", "wanna", "i mean", "you know what", "let me", "well,", "actually", "fair enough", "that makes sense", "long story short", "at the end of the day"].filter(c => (" " + r.text.toLowerCase() + " ").includes(c.replace(",", "")));
      const contr = (r.text.match(/\b\w+'(m|re|s|ll|ve|d|t)\b/gi) || []).length;
      P.weekRec[day] = { wpm, n: a.n, uniq: a.uniq, fillers: a.fillers, clar, d: today() }; P.xp += 30; touchStreak(); save(); renderStats();
      const tips = [];
      if (r.secs < 55) tips.push("⏱ تكلمت أقل من دقيقة — حاول أن تستمر، أضف تفاصيل وأمثلة.");
      if (wpm < 100) tips.push("🐢 السرعة أقل من 100 كلمة/دقيقة — الناطقون 130–160. استعمل الوصل والكلمات الضعيفة لتسرّع بشكل طبيعي.");
      else if (wpm > 175) tips.push("🚀 سريع جداً — أبطئ قليلاً وركز على الوضوح والتوقفات الطبيعية.");
      if (a.fillers > 4) tips.push("🔁 حشو كثير (um/uh) — استبدله بـ Well..., Let me see..., The thing is...");
      if (contr < 2 && a.n > 30) tips.push("🤖 قليل من الاختصارات — قل I'm, it's, don't, I've بدل الشكل الكامل.");
      if (clar && clar < 75) tips.push("🗣 ثقة التعرف على كلامك منخفضة — لفظك يحتاج وضوحاً أكثر. أعد تمارين اليوم و«مختبر اللفظ».");
      if (!chunks.length) tips.push("💬 لم تستعمل عبارات الناطقين — جرّب: to be honest, the thing is, I guess, kind of.");
      out.innerHTML = `<div class="anscard"><div class="ltext" dir="ltr">${r.text ? esc(r.text) : "<i>لم يُسجَّل كلام</i>"}</div>
        <div class="metrics"><span>⏱ ${fmt(r.secs)}</span><span>📝 ${a.n} كلمة</span><span>⚡ ${wpm} كلمة/دقيقة</span><span>🧠 ${a.uniq} كلمة مختلفة</span><span>🗣 وضوح: ${clar || "—"}%</span><span>✂️ اختصارات: ${contr}</span><span>💬 عبارات ناطقين: ${chunks.join(", ") || "—"}</span>${a.fillers ? `<span>⚠️ حشو: ${a.fillers}</span>` : ""}</div>
        <div class="list">${tips.map(t => `<div class="gnote">${t}</div>`).join("") || `<div class="gnote">🔥 ممتاز! أداء طبيعي وطليق. أعد التحدي غداً بموضوع اليوم التالي.</div>`}</div>
        ${r.audio ? `<button class="sb" data-act="playme" data-src="${r.audio}">▶ اسمع نفسك</button>` : ""}</div>`;
    });
    return;
  }
  if (!SR) { out.innerHTML = `<div class="warn">استخدم Chrome أو Edge للتسجيل.</div>`; return; }
  speechSynthesis.cancel(); btn.textContent = "⏹ أنهيت"; out.innerHTML = `<div class="ltext" dir="ltr" id="wkLive">…</div>`;
  WK.rec = longListen(t => { const el = $("#wkLive"); if (el) el.textContent = t; });
  const st = Date.now(); WK.timer = setInterval(() => { const el = $("#wkT"); if (el) el.textContent = fmt((Date.now() - st) / 1000); if ((Date.now() - st) > 180000) wkRecord(btn); }, 250);
}

document.addEventListener("click", e => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act;
  if (act === "wk-shadow") wkShadow($(".shadow").textContent, +a.dataset.r);
  else if (act === "wk-stop") { WK.shadowing = false; speechSynthesis.cancel(); }
  else if (act === "wk-rec") wkRecord(a);
});
document.addEventListener("change", e => {
  const k = e.target.dataset && e.target.dataset.week; if (!k) return;
  P.week = P.week || {}; P.week[k] = e.target.checked; if (e.target.checked) { P.xp += 10; touchStreak(); } save(); renderStats();
  const s = e.target.closest(".wblock"); if (s) s.classList.toggle("done", e.target.checked);
});
