/* =========================================================
   محتوى الدروس — كل اللغات
   sound:   {id,t,ipa,ar,pairs:[[a,b]],words:[],s:[]}
   dialog:  {id,t,ar,lines:[[who,text,ar,grammarNote?]]}  who: A = الطرف الآخر, Y = أنت
   grammar: {t,ar,ex:[[sentence,ar]]}
   ========================================================= */

const DATA = {

/* ======================= ENGLISH ======================= */
en: {
  name: "English", ar: "الإنجليزية", flag: "🇬🇧", code: "en-US",
  sounds: [
    { id:"pb", t:"P و B", ipa:"/p/ – /b/",
      ar:"العربية ما فيها حرف P، لذلك كثير منا يلفظ <b>park</b> مثل <b>bark</b>. الـ P تُلفظ بإغلاق الشفتين ثم فتحهما مع <b>نفخة هواء قوية وبدون اهتزاز الحنجرة</b>. الـ B نفس الحركة لكن مع اهتزاز الحنجرة وبدون نفخة.<br>🔸 تجربة: ضع يدك أمام فمك وقل pen — لازم تحس بالهواء. قل Ben — الهواء أقل بكثير.",
      pairs:[["pen","Ben"],["pack","back"],["pie","buy"],["pear","bear"],["cap","cab"],["pull","bull"]],
      s:["Please put the paper in the bag.","Peter bought a big purple pen.","The pilot parked the plane by the beach."] },
    { id:"fv", t:"F و V", ipa:"/f/ – /v/",
      ar:"الـ V تشبه F بالضبط: <b>الأسنان العلوية تلمس الشفة السفلى</b>، لكن مع <b>اهتزاز الحنجرة</b> (ضع إصبعك على حنجرتك وحس بالرجفة). لا تحولها إلى F ولا إلى W.",
      pairs:[["fan","van"],["fine","vine"],["few","view"],["safe","save"],["leaf","leave"],["ferry","very"]],
      s:["Very few videos have five views.","I love living in a village.","Have a very good evening."] },
    { id:"th", t:"TH: ث و ذ", ipa:"/θ/ – /ð/",
      ar:"أهم صوت عند العرب وهو سهل لأنه موجود عندنا! <b>θ = ث</b> (think, three) و <b>ð = ذ</b> (this, they). أخرج طرف لسانك قليلاً بين أسنانك وانفخ.<br>❌ لا تقل «سِنك» ولا «تري» ولا «زِس». ✅ قل «ثِنك» «ثري» «ذِس».",
      pairs:[["think","sink"],["thank","tank"],["three","tree"],["they","day"],["thin","tin"],["mouth","mouse"]],
      s:["I think these three things are worth it.","Thank you for thinking of them.","This is the thirtieth of the month."] },
    { id:"ii", t:"الحركة القصيرة والطويلة ɪ / iː", ipa:"/ɪ/ – /iː/",
      ar:"<b>ɪ</b> قصيرة ومرتخية (ship, sit) — بين الكسرة والفتحة الخفيفة، الفم مرتخٍ. <b>iː</b> طويلة ومشدودة (sheep, seat) — مثل «ي» ممدودة مع ابتسامة.<br>⚠️ الخلط بينهما يغيّر المعنى بالكامل: live (يعيش) / leave (يغادر).",
      pairs:[["ship","sheep"],["sit","seat"],["live","leave"],["fill","feel"],["bit","beat"],["chip","cheap"]],
      s:["Please sit in this seat.","Will you leave or live here?","The ship carried sheep."] },
    { id:"ae", t:"æ و e و ʌ", ipa:"/æ/ – /e/ – /ʌ/",
      ar:"<b>æ</b> (cat, bad): افتح فمك كثيراً كأنك تقول «اَ» مع إمالة نحو «ئِ» — الفك ينزل. <b>e</b> (bed): أقل فتحاً. <b>ʌ</b> (cup, but): قصيرة من وسط الفم مثل الفتحة العربية «أَ» السريعة.",
      pairs:[["bad","bed"],["man","men"],["cap","cup"],["hat","hut"],["bag","bug"],["cat","cut"]],
      s:["The black cat sat on my bag.","My brother runs every Sunday.","That man has a bad cup of coffee."] },
    { id:"schwa", t:"الشوا ə ونبر الكلمة", ipa:"/ə/ + stress",
      ar:"<b>أهم سر للطلاقة:</b> الإنجليزي لا يلفظ كل الحركات بوضوح. المقطع غير المنبور يصير صوتاً ضعيفاً جداً اسمه <b>schwa /ə/</b> مثل «اُ» خفيفة.<br>banana = bə-<b>NA</b>-nə ، computer = kəm-<b>PYU</b>-tər.<br>🔸 قوِّ المقطع المنبور (أعلى وأطول)، وأضعِف الباقي.",
      words:["banana","about","computer","photograph","photography","comfortable","vegetable","chocolate","interesting","development","important","information"],
      s:["I'd like a cup of coffee.","It's a problem for the company.","Can you tell me about the information?"] },
    { id:"cl", t:"تجمّع السواكن (بدون إ)", ipa:"spr, str, sk, -ksts",
      ar:"العربي يضيف حركة قبل الساكنين: «إسبرنج»، «إسكول». أو بينهما: «بِلاستك». <b>ابدأ مباشرة بالـ s</b> كأنك تقول «ssss» ثم أكمل: sss-pring.<br>كذلك في النهاية: months, texts, asked — لا تضف حركة.",
      words:["spring","street","school","strong","splash","sport","plastic","texts","months","asked","world","clothes"],
      s:["She speaks Spanish at school.","Strong students ask smart questions.","I asked for three plastic spoons."] },
    { id:"ed", t:"نهاية ‎-ed‎ (الماضي)", ipa:"/t/ – /d/ – /ɪd/",
      ar:"<b>/t/</b> بعد الأصوات المهموسة (p, k, s, sh, ch, f): worked = «وُرْكت»، stopped = «ستوبت».<br><b>/d/</b> بعد المجهورة والحركات: played = «بليْد»، lived.<br><b>/ɪd/</b> فقط بعد t و d: wanted = «وونتِد»، needed.<br>❌ لا تقل «وُركِد».",
      words:["worked","stopped","watched","laughed","played","lived","called","wanted","needed","decided"],
      s:["I worked, played and wanted more.","She stopped and waited for the bus.","We watched a movie and laughed a lot."] },
    { id:"link", t:"الوصل والكلام المتصل", ipa:"linking",
      ar:"الناطقون لا يقطعون الكلمات. الساكن في آخر كلمة يتصل بالحركة في أول الكلمة التالية:<br>turn it off → <b>tur-ni-toff</b> ، pick it up → <b>pi-ki-tup</b>.<br>وفي الكلام السريع: going to → <b>gonna</b> ، want to → <b>wanna</b> ، what do you → <b>whaddaya</b>.",
      s:["Turn it off.","Pick it up.","What are you going to do?","I want to go out.","Can I have a glass of water?","Let me think about it."] },
    { id:"silent", t:"الحروف الصامتة وحرف R", ipa:"silent letters / r",
      ar:"حروف تُكتب ولا تُلفظ: <b>k</b>nife, <b>w</b>rite, lis<b>t</b>en, cas<b>t</b>le, i<b>s</b>land, We<b>d</b>nesday, com<b>b</b>, <b>h</b>our.<br>حرف <b>R</b> الأمريكي: لا تضرب اللسان (ليس «ر» عربية)، بل اثنِ طرف لسانك للخلف دون أن يلمس شيئاً.",
      words:["knife","write","listen","castle","island","Wednesday","comb","hour","honest","salmon","right","world"],
      s:["I know the right answer.","Listen, the island is very near.","Write it on Wednesday."] },
    { id:"into", t:"التنغيم (لحن الجملة)", ipa:"↗ ↘",
      ar:"<b>سؤال نعم/لا ↗</b> الصوت يرتفع في الآخر: Are you ready↗?<br><b>سؤال بأداة wh ↘</b> الصوت ينزل: Where do you live↘?<br><b>الجملة الخبرية ↘</b> تنزل في النهاية. التنغيم الصحيح يجعلك تبدو مهذباً وواثقاً.",
      s:["Are you ready?","Where do you live?","Do you like it?","What time is it?","I'm really happy to see you."] }
  ],
  dialogs: [
    { id:"intro", t:"التعارف", ar:"أول لقاء مع شخص جديد",
      lines:[
        ["A","Hi! I don't think we've met. I'm Sarah.","مرحبا! لا أظن أننا التقينا. أنا سارة.","we've met = we have met: المضارع التام لشيء حدث (أو لم يحدث) حتى الآن."],
        ["Y","Nice to meet you, Sarah. I'm Ahmad.","تشرفت بمعرفتك يا سارة. أنا أحمد."],
        ["A","Where are you from, Ahmad?","من أين أنت يا أحمد؟","سؤال بـ Where → الصوت ينزل في آخره ↘"],
        ["Y","I'm from Deir ez-Zor in Syria, but I live in Germany now.","أنا من دير الزور في سوريا، لكني أعيش في ألمانيا الآن.","live: المضارع البسيط للحقائق والعادات. انتبه: live قصيرة وليست leave."],
        ["A","Oh, interesting! What do you do?","أوه، مثير! ماذا تعمل؟","What do you do? = ما هي مهنتك؟ (وليس: ماذا تفعل الآن)"],
        ["Y","I work in sales. I've been here for three years.","أعمل في المبيعات. أنا هنا منذ ثلاث سنوات.","I've been here for... : المضارع التام مع for للمدة. three تبدأ بـ ث!"],
        ["A","Your English is really good!","إنجليزيتك جيدة جداً!"],
        ["Y","Thank you! I'm working on my pronunciation.","شكراً! أنا أعمل على تحسين لفظي.","I'm working: المضارع المستمر لشيء يحدث في هذه الفترة."]
      ]},
    { id:"coffee", t:"في المقهى", ar:"طلب قهوة بأدب",
      lines:[
        ["A","Hi there, what can I get you?","أهلاً، ماذا أحضر لك؟"],
        ["Y","Could I have a large cappuccino, please?","هل يمكنني الحصول على كابتشينو كبير من فضلك؟","Could I have... أكثر أدباً من I want. وصل: Could-I-have → كُدايهاف"],
        ["A","Sure. Would you like anything else?","أكيد. هل تريد شيئاً آخر؟","Would you like = هل تريد (بأدب)."],
        ["Y","Yes, a chocolate muffin, please.","نعم، كعكة شوكولا من فضلك.","chocolate = CHOK-lət (مقطعين فقط!)"],
        ["A","For here or to go?","هنا أم سفري؟"],
        ["Y","To go, please. Can I pay by card?","سفري من فضلك. هل يمكنني الدفع بالبطاقة؟","pay by: انتبه P ثم B!"],
        ["A","Of course. That's seven fifty.","طبعاً. المبلغ سبعة وخمسون.","That's = That is (اختصار)."],
        ["Y","Here you are. Thanks a lot!","تفضل. شكراً جزيلاً!"]
      ]},
    { id:"dir", t:"السؤال عن الطريق", ar:"في الشارع",
      lines:[
        ["Y","Excuse me, could you tell me how to get to the train station?","عفواً، هل يمكنك أن تخبرني كيف أصل لمحطة القطار؟","سؤال غير مباشر: how to get (بدون do)."],
        ["A","Sure. Go straight ahead and turn left at the traffic lights.","أكيد. امشِ مباشرة ثم انعطف يساراً عند الإشارة.","أفعال الأمر تبدأ بالفعل مباشرة: Go, Turn."],
        ["Y","Is it far from here?","هل هي بعيدة من هنا؟","سؤال نعم/لا ↗"],
        ["A","Not really. It's about a ten-minute walk.","ليس كثيراً. حوالي عشر دقائق مشياً.","a ten-minute walk: minute مفرد لأنها صفة."],
        ["Y","Great. Is there a bus I can take?","ممتاز. هل يوجد باص يمكنني ركوبه؟"],
        ["A","Yes, the number five stops right over there.","نعم، الباص رقم خمسة يقف هناك تماماً."],
        ["Y","Thank you so much for your help!","شكراً جزيلاً على مساعدتك!"]
      ]},
    { id:"job", t:"مقابلة عمل", ar:"أسئلة شائعة في مقابلات العمل",
      lines:[
        ["A","So, tell me a little about yourself.","إذن، أخبرني قليلاً عن نفسك."],
        ["Y","I have five years of experience in customer service.","لدي خمس سنوات خبرة في خدمة العملاء.","experience = ik-SPEER-ee-əns"],
        ["A","Why do you want to work for our company?","لماذا تريد العمل في شركتنا؟","want to → wanna في الكلام السريع."],
        ["Y","I've heard great things about your team, and I'd like to grow here.","سمعت أشياء رائعة عن فريقكم، وأود أن أتطور هنا.","I'd like = I would like (أود)."],
        ["A","What is your biggest strength?","ما أكبر نقطة قوة لديك؟","strength: تجمّع سواكن str + ngth — بدون إ!"],
        ["Y","I'm a good listener and I solve problems quickly.","أنا مستمع جيد وأحل المشاكل بسرعة.","listener: الـ t صامتة."],
        ["A","When can you start?","متى تستطيع البدء؟"],
        ["Y","I could start next month, if that works for you.","يمكنني البدء الشهر القادم، إذا كان ذلك يناسبك.","could للاقتراح المهذب. months/month: ث في الآخر."]
      ]},
    { id:"doc", t:"عند الطبيب", ar:"وصف الأعراض",
      lines:[
        ["A","Good morning. What seems to be the problem?","صباح الخير. ما المشكلة؟"],
        ["Y","I've had a headache and a sore throat since Monday.","عندي صداع والتهاب حلق منذ الاثنين.","I've had ... since: المضارع التام مع since لنقطة بداية. throat تبدأ بـ ث."],
        ["A","Do you have a fever?","هل عندك حرارة؟","fever: V مجهورة."],
        ["Y","Yes, a little. And I feel very tired.","نعم، قليلاً. وأشعر بتعب شديد.","feel طويلة /iː/ وليست fill."],
        ["A","Are you taking any medicine?","هل تأخذ أي دواء؟"],
        ["Y","Only some painkillers.","فقط بعض المسكنات."],
        ["A","OK. You should rest and drink plenty of water.","حسناً. يجب أن ترتاح وتشرب الكثير من الماء.","should للنصيحة."],
        ["Y","Thank you, doctor.","شكراً دكتور."]
      ]},
    { id:"small", t:"دردشة مع زميل", ar:"Small talk في العمل",
      lines:[
        ["A","Hey! How was your weekend?","هاي! كيف كانت عطلتك؟","was: ماضي is."],
        ["Y","It was great, thanks. I went hiking with some friends.","كانت رائعة، شكراً. ذهبت للمشي في الطبيعة مع أصدقاء.","went: ماضي go (غير منتظم)."],
        ["A","Nice! Where did you go?","جميل! أين ذهبتم؟","did + الفعل بالمصدر: did you go (وليس went)."],
        ["Y","We went to the mountains. The weather was perfect.","ذهبنا إلى الجبال. الطقس كان مثالياً.","weather (طقس) تُلفظ مثل whether — ذ في الوسط."],
        ["A","Sounds amazing. I just stayed at home and watched movies.","يبدو رائعاً. أنا بقيت بالبيت وشاهدت أفلاماً.","stayed = /d/ ، watched = /t/"],
        ["Y","That sounds relaxing too. Are you free for lunch today?","يبدو مريحاً أيضاً. هل أنت متفرغ للغداء اليوم؟"],
        ["A","Sure, let's go at one.","أكيد، لنذهب الساعة الواحدة.","let's = let us (اقتراح)."]
      ]}
  ],
  grammar: [
    { t:"المضارع البسيط vs المستمر", ar:"<b>Simple</b> للعادات والحقائق: I work every day. <b>Continuous</b> لما يحدث الآن أو هذه الفترة: I'm working now. لاحظ لفظ <b>-s</b> للغائب: works /s/ ، lives /z/ ، watches /ɪz/.",
      ex:[["She works in a bank.","هي تعمل في بنك."],["She's working from home today.","هي تعمل من البيت اليوم."],["He watches TV every evening.","هو يشاهد التلفاز كل مساء."]]},
    { t:"الماضي البسيط", ar:"للأحداث المنتهية: yesterday, last week. المنتظم بـ -ed (انتبه للفظ: /t/ /d/ /ɪd/). في النفي والسؤال نستخدم did + المصدر.",
      ex:[["I visited my friend yesterday.","زرت صديقي أمس."],["Did you call him?","هل اتصلت به؟"],["I didn't see the message.","لم أرَ الرسالة."]]},
    { t:"المضارع التام Present Perfect", ar:"have/has + التصريف الثالث. لخبرة حياتية، أو شيء بدأ ومستمر (for/since)، أو نتيجته واضحة الآن. في الكلام: I have → <b>I've</b> ، he has → <b>he's</b>.",
      ex:[["I've lived here for three years.","أعيش هنا منذ ثلاث سنوات."],["Have you ever been to London?","هل سبق أن زرت لندن؟"],["She's just finished her work.","لقد أنهت عملها للتو."]]},
    { t:"الأسئلة والتنغيم", ar:"سؤال نعم/لا: الفعل المساعد أولاً والصوت ↗. سؤال wh: الأداة أولاً والصوت ↘. استمع وكرر مع تقليد اللحن.",
      ex:[["Do you speak German?","هل تتكلم الألمانية؟"],["What do you usually eat for breakfast?","ماذا تأكل عادة على الفطور؟"],["Can you help me?","هل يمكنك مساعدتي؟"]]},
    { t:"الأدب: would / could", ar:"بدل I want قل <b>I'd like</b>. بدل Give me قل <b>Could you...?</b> أو <b>Would you mind...?</b> هذا يغيّر انطباع الناس عنك كلياً.",
      ex:[["I'd like a table for two, please.","أود طاولة لشخصين من فضلك."],["Could you repeat that, please?","هل يمكنك تكرار ذلك من فضلك؟"],["Would you mind opening the window?","هل تمانع أن تفتح النافذة؟"]]},
    { t:"الجملة الشرطية الأولى", ar:"If + مضارع بسيط ، will + مصدر. لاحتمال حقيقي في المستقبل. I will → <b>I'll</b> (تُلفظ «آل»).",
      ex:[["If it rains, I'll stay at home.","إذا أمطرت سأبقى في البيت."],["If you study every day, you'll improve fast.","إذا درست كل يوم ستتحسن بسرعة."],["I'll call you if I need help.","سأتصل بك إذا احتجت مساعدة."]]},
    { t:"الاختصارات والأشكال الضعيفة", ar:"في الكلام الحقيقي: can → /kən/ ، to → /tə/ ، for → /fər/ ، and → /ən/. هذا سبب أن الناطقين يبدون «سريعين». قلّدهم.",
      ex:[["I can do it.","أستطيع فعلها."],["I'm going to the shop for some bread and milk.","أنا ذاهب للمحل لشراء خبز وحليب."],["It's time to go.","حان وقت الذهاب."]]}
  ],
  vocab: [
    ["comfortable","مريح — KUMF-tə-bəl (3 مقاطع)"],["vegetable","خضار — VEJ-tə-bəl"],["Wednesday","الأربعاء — WENZ-day"],["February","شباط/فبراير"],["clothes","ملابس — مقطع واحد"],["receipt","إيصال — الـ p صامتة"],["recipe","وصفة طبخ — RES-ə-pee"],["island","جزيرة — الـ s صامتة"],["women","نساء — WIM-in"],["determine","يحدد — di-TUR-min"],["develop","يطوّر — di-VEL-əp"],["question","سؤال"],["world","العالم"],["girl","بنت"],["thought","فكرة/فكّر"],["through","عبر/خلال"],["though","مع أن"],["three","ثلاثة"],["salmon","سلمون — الـ l صامتة"],["suite","جناح فندقي — sweet"],["choir","جوقة — KWAI-ər"],["quiet","هادئ"],["quite","تماماً/إلى حد ما"],["schedule","جدول مواعيد"],["specific","محدد"],["particularly","خصوصاً"],["entrepreneur","رائد أعمال"],["development","تطوير"],["often","غالباً — الـ t غالباً صامتة"],["literally","حرفياً"]
  ]
},

/* ======================= DEUTSCH ======================= */
de: {
  name: "Deutsch", ar: "الألمانية", flag: "🇩🇪", code: "de-DE", focus: true,
  sounds: [
    { id:"ue", t:"Ü ü", ipa:"/yː/ – /ʏ/",
      ar:"قل «ي» طويلة (iii) ثم — <b>دون أن تحرك لسانك</b> — دوّر شفتيك كأنك تقول «و». هذا هو Ü.<br>لا تقل «يو» ولا «و». Tür ≠ Tour ، für ≠ vier.",
      pairs:[["Tür","Tier"],["für","vier"],["Küste","Kiste"],["Bühne","Biene"],["lügen","liegen"]],
      words:["über","müde","Glück","Frühstück","grün","Tschüss","Übung","natürlich"],
      s:["Ich bin müde und möchte frühstücken.","Für fünf Tage über München.","Tschüss, bis Montag!"] },
    { id:"oe", t:"Ö ö", ipa:"/øː/ – /œ/",
      ar:"قل «إي» (eee مثل Tee) ثم دوّر شفتيك مع بقاء اللسان مكانه. Ö ليست «أو» ولا «إي».<br>schön ≠ schon ، Söhne ≠ Sehne.",
      pairs:[["schön","schon"],["Söhne","Sehne"],["Höhle","Hölle"],["lösen","lesen"],["Töne","Tone"]],
      words:["schön","hören","möchten","Öl","können","König","Köln","zwölf"],
      s:["Ich möchte das hören.","Köln ist eine schöne Stadt.","Können wir um zwölf Uhr gehen?"] },
    { id:"ch", t:"CH: Ich-Laut و Ach-Laut", ipa:"/ç/ – /x/",
      ar:"<b>Ach-Laut /x/ = خ</b> بعد a, o, u, au: Bach, doch, Buch, auch.<br><b>Ich-Laut /ç/</b> بعد e, i, ä, ö, ü, ei, eu وبعد السواكن: ich, nicht, Milch. ضع لسانك كأنك تقول «ي» وانفخ هواءً بقوة — صوت يشبه «هـ» حادّة/«ش» خفيفة. <b>ليس «ش» وليس «خ»!</b><br>-ig في آخر الكلمة = Ich-Laut: billig, wichtig.",
      words:["ich","nicht","Milch","Mädchen","wichtig","sprechen","Bach","doch","Buch","auch","Nacht","Küche"],
      s:["Ich spreche nicht so schnell.","Das ist wirklich wichtig.","Ich brauche auch ein Buch für die Küche."] },
    { id:"r", t:"حرف R الألماني", ipa:"/ʁ/ – [ɐ]",
      ar:"في أول الكلمة وبعد السواكن: R من الحلق قريب جداً من <b>«غ» العربية</b> لكن أخف: rot, Brot, Frau.<br>في آخر الكلمة وبعد الحركة الطويلة يصير <b>R حركة «ـا» خفيفة [ɐ]</b>: der = «ديا»، Bier = «بيا»، Lehrer = «ليرا».<br>هذا أهم شيء ليبدو كلامك ألمانياً أصيلاً!",
      words:["rot","Brot","Frau","richtig","Reise","der","Bier","hier","Lehrer","Wasser","Tür","vier"],
      s:["Der Lehrer trinkt hier Wasser.","Ich reise mit meiner Frau nach Bremen.","Das ist richtig, vier Brote bitte."] },
    { id:"eiie", t:"EI و IE", ipa:"/aɪ/ – /iː/",
      ar:"القاعدة الذهبية: <b>اقرأ الحرف الثاني</b>.<br><b>ei</b> = «آي»: mein, Wein, drei, Zeit.<br><b>ie</b> = «إي» طويلة: wie, Liebe, vier, Bier.<br>و <b>eu / äu</b> = «أوي»: heute, Deutsch, Häuser.",
      
      words:["mein","drei","Zeit","Arbeit","wie","vier","Liebe","spielen","heute","Deutsch","neu","Häuser"],
      s:["Wie viel Zeit hast du heute?","Drei Freunde spielen bei mir.","Ich lerne seit vier Monaten Deutsch."] },
    { id:"z", t:"Z و S و ß", ipa:"/ts/ – /z/ – /s/",
      ar:"<b>Z = «تس»</b> دائماً: Zeit = «تسايت»، zehn، Zug. (نفس الصوت: tz في Platz).<br><b>S قبل حركة = «ز»</b>: Sonne, sagen, Sie, lesen.<br><b>ss و ß = «س»</b>: Wasser, Straße, groß.",
      words:["Zeit","zehn","Zug","Zimmer","Platz","jetzt","Sonne","sagen","Sie","lesen","Straße","groß"],
      s:["Der Zug kommt um zehn Uhr.","Sie sagen, die Sonne scheint.","Die Straße ist sehr groß."] },
    { id:"sch", t:"SCH, SP, ST", ipa:"/ʃ/ – /ʃp/ – /ʃt/",
      ar:"<b>sch = ش</b>: Schule, schön.<br><b>sp و st في أول الكلمة (أو أول جزء منها) = «شب» و «شت»</b>: sprechen = «شبريخن»، Stadt = «شتات»، verstehen = «فيرشتيين».<br>في وسط الكلمة أو آخرها تبقى «سب/ست»: Fenster, ist, erste.",
      words:["Schule","schreiben","sprechen","Sport","spät","Stadt","Straße","stehen","verstehen","Beispiel","ist","Fenster"],
      s:["Ich verstehe nicht, sprechen Sie bitte langsamer.","Wir spielen Sport in der Stadt.","Es ist schon spät."] },
    { id:"wv", t:"W و V و J", ipa:"/v/ – /f/ – /j/",
      ar:"<b>W = V الإنجليزية</b> (ڤ): Wasser = «ڤاسر»، wie، Woche.<br><b>V = F</b> غالباً: Vater = «فاتر»، viel، vier، von.<br><b>J = ي</b>: ja, Jahr, Job = «يوب».",
      words:["Wasser","wie","warum","Woche","Vater","viel","vier","von","ja","Jahr","jetzt","Juni"],
      s:["Warum trinkst du so viel Wasser?","Mein Vater ist vierzig Jahre alt.","Ja, jetzt im Juni."] },
    { id:"long", t:"حركة طويلة أم قصيرة", ipa:"Staat / Stadt",
      ar:"<b>طويلة</b> قبل حرف ساكن واحد، أو مع h بعد الحركة، أو حركة مضاعفة: Tag, Jahr, Boot, Lehrer.<br><b>قصيرة</b> قبل ساكنين أو حرف مضاعف: Stadt, Mann, kommen, bitte.<br>الخطأ يغيّر المعنى: Staat (دولة) / Stadt (مدينة)، Miete (إيجار) / Mitte (منتصف).",
      pairs:[["Staat","Stadt"],["Miete","Mitte"],["Ofen","offen"],["Saat","satt"],["bieten","bitten"]],
      s:["Die Stadt liegt in der Mitte.","Die Miete ist zu hoch.","Ich komme morgen um acht Uhr."] },
    { id:"auslaut", t:"تشديد النهاية (Auslautverhärtung)", ipa:"b→p, d→t, g→k",
      ar:"في <b>آخر الكلمة أو المقطع</b>: b تُلفظ p، d تُلفظ t، g تُلفظ k.<br>Hund = «هونت»، Tag = «تاك»، gelb = «غيلب».<br>لكن في الجمع ترجع: Hunde = «هونده»، Tage = «تاغه».",
      words:["Hund","Tag","gelb","Kind","Abend","Freund","halb","Geld","Weg","Bild"],
      s:["Guten Abend, mein Freund!","Das Kind hat einen Hund.","Ich brauche Geld für den Tag."] },
    { id:"e", t:"الـ e في الآخر (Schwa)", ipa:"/ə/ – -en, -er",
      ar:"الـ <b>e</b> غير المنبورة في آخر الكلمة = صوت خفيف «ـه»: bitte = «بِتّه»، Name, heute.<br><b>-en</b> في آخر الأفعال: تكاد الـ e تختفي: machen = «ماخن»، haben = «هابن».<br><b>-er</b> = «ـا»: aber = «آبا»، Lehrer.",
      words:["bitte","danke","heute","Name","Ende","machen","haben","gehen","aber","immer","besser","Mutter"],
      s:["Danke, das ist immer besser.","Wir machen heute eine Pause.","Meine Mutter heißt Fatima."] }
  ],
  dialogs: [
    { id:"vorstellen", t:"sich vorstellen — التعارف", ar:"تقديم نفسك بالألمانية",
      lines:[
        ["A","Hallo! Ich heiße Anna. Wie heißen Sie?","مرحبا! اسمي آنا. ما اسمك؟","Sie (بحرف كبير) = حضرتك (رسمي). du = أنت (غير رسمي)."],
        ["Y","Guten Tag! Ich heiße Ahmad. Freut mich.","نهارك سعيد! اسمي أحمد. تشرفت.","الفعل في المرتبة الثانية دائماً: Ich (1) heiße (2) Ahmad."],
        ["A","Woher kommen Sie?","من أين أنت؟","W-Frage: كلمة السؤال أولاً ثم الفعل."],
        ["Y","Ich komme aus Deir ez-Zor in Syrien. Und Sie?","أنا من دير الزور في سوريا. وأنت؟","aus + الدولة (Dativ)."],
        ["A","Ich komme aus Berlin. Wie lange wohnen Sie schon hier?","أنا من برلين. منذ متى تسكن هنا؟","wohnen = يسكن. schon = منذ/بالفعل."],
        ["Y","Ich wohne seit zwei Jahren in Deutschland.","أسكن في ألمانيا منذ سنتين.","seit + Dativ: zwei Jahren (n في الجمع بالـDativ). المضارع مع seit (وليس الماضي)!"],
        ["A","Sie sprechen schon sehr gut Deutsch!","أنت تتكلم الألمانية جيداً جداً!"],
        ["Y","Danke! Ich lerne jeden Tag.","شكراً! أنا أتعلم كل يوم.","jeden Tag: Akkusativ للزمن (der Tag → jeden)."]
      ]},
    { id:"baecker", t:"beim Bäcker — عند الخباز", ar:"الشراء والطلب",
      lines:[
        ["A","Guten Morgen! Was darf es sein?","صباح الخير! ماذا تريد؟","Was darf es sein? = جملة ثابتة في المحلات."],
        ["Y","Guten Morgen! Ich hätte gern zwei Brötchen, bitte.","صباح الخير! أريد قطعتي خبز صغير من فضلك.","Ich hätte gern = أود (مهذبة جداً). Brötchen: ö + Ich-Laut."],
        ["A","Sonst noch etwas?","شيء آخر؟"],
        ["Y","Ja, ein Stück Apfelkuchen und einen Kaffee.","نعم، قطعة كعكة تفاح وقهوة.","einen Kaffee: der Kaffee → Akkusativ einen (لأنه مفعول به)."],
        ["A","Zum Mitnehmen oder zum Hieressen?","سفري أم هنا؟","zum = zu dem."],
        ["Y","Zum Mitnehmen, bitte. Was macht das?","سفري من فضلك. كم المبلغ؟","Was macht das? = كم الحساب؟"],
        ["A","Das macht sechs Euro achtzig.","المبلغ ستة يورو وثمانون.","sechs = «زِكس»، achtzig = Ach-Laut + تس."],
        ["Y","Kann ich mit Karte zahlen?","هل يمكنني الدفع بالبطاقة؟","Modalverb (kann) في المرتبة الثانية/الأولى بالسؤال، والفعل الأصلي (zahlen) في الآخر."]
      ]},
    { id:"arzt", t:"beim Arzt — عند الطبيب", ar:"وصف المرض وأخذ موعد",
      lines:[
        ["A","Guten Tag. Was fehlt Ihnen?","نهارك سعيد. مم تشكو؟","Was fehlt Ihnen? = ما بك؟ (Ihnen = Dativ من Sie)."],
        ["Y","Ich habe seit drei Tagen Kopfschmerzen und Fieber.","عندي صداع وحرارة منذ ثلاثة أيام.","seit drei Tagen (Dativ جمع + n)."],
        ["A","Haben Sie auch Husten?","هل عندك سعال أيضاً؟"],
        ["Y","Ja, und mein Hals tut weh.","نعم، وحلقي يؤلمني.","weh tun: mein Hals tut weh / meine Füße tun weh."],
        ["A","Ich schreibe Sie für drei Tage krank.","سأعطيك إجازة مرضية لثلاثة أيام.","krankschreiben = إعطاء إجازة مرضية (مهم جداً في العمل)."],
        ["Y","Brauche ich ein Rezept?","هل أحتاج وصفة طبية؟","Rezept = وصفة (طبية أو طبخ)."],
        ["A","Ja, nehmen Sie diese Tabletten dreimal am Tag.","نعم، خذ هذه الحبوب ثلاث مرات يومياً.","أمر رسمي: الفعل + Sie: Nehmen Sie!"],
        ["Y","Vielen Dank. Auf Wiedersehen!","شكراً جزيلاً. إلى اللقاء!","Wiedersehen: W = ڤ، ie = إي طويلة."]
      ]},
    { id:"wohnung", t:"Wohnungssuche — البحث عن شقة", ar:"الاتصال بصاحب شقة",
      lines:[
        ["Y","Guten Tag, ich rufe wegen der Wohnung an.","نهارك سعيد، أتصل بخصوص الشقة.","anrufen فعل منفصل: ich rufe ... an. wegen + Genitiv (der Wohnung)."],
        ["A","Ja, gerne. Was möchten Sie wissen?","نعم بكل سرور. ماذا تريد أن تعرف؟"],
        ["Y","Wie hoch ist die Miete warm?","كم الإيجار شامل التدفئة؟","Warmmiete = مع التدفئة والمصاريف، Kaltmiete = بدونها."],
        ["A","Die Warmmiete beträgt achthundert Euro.","الإيجار الشامل ثمانمئة يورو."],
        ["Y","Ist die Wohnung noch frei?","هل الشقة ما زالت متاحة؟"],
        ["A","Ja, ab dem ersten Januar.","نعم، ابتداءً من الأول من كانون الثاني."],
        ["Y","Kann ich die Wohnung besichtigen?","هل يمكنني معاينة الشقة؟","besichtigen = يعاين/يزور. Modalverb + Infinitiv في الآخر."],
        ["A","Natürlich. Passt Ihnen Samstag um elf Uhr?","طبعاً. هل يناسبك السبت الساعة الحادية عشرة؟","passen + Dativ: Passt Ihnen...? = يناسبك؟"],
        ["Y","Ja, das passt mir gut. Bis Samstag!","نعم، يناسبني جيداً. إلى السبت!"]
      ]},
    { id:"amt", t:"beim Amt — في الدائرة الرسمية", ar:"Jobcenter / Ausländerbehörde",
      lines:[
        ["A","Guten Tag. Haben Sie einen Termin?","نهارك سعيد. هل عندك موعد؟","einen Termin: der Termin → Akkusativ."],
        ["Y","Ja, ich habe um zehn Uhr einen Termin bei Frau Müller.","نعم، عندي موعد الساعة العاشرة عند السيدة مولر.","bei + Dativ مع الأشخاص."],
        ["A","Ihren Ausweis, bitte.","هويتك من فضلك."],
        ["Y","Hier, bitte. Ich möchte meinen Aufenthaltstitel verlängern.","تفضل. أريد تمديد إقامتي.","möchte + Infinitiv في الآخر: verlängern."],
        ["A","Haben Sie alle Unterlagen dabei?","هل معك كل الأوراق؟","Unterlagen = أوراق/مستندات (مهمة جداً!)."],
        ["Y","Ich glaube schon. Fehlt noch etwas?","أظن ذلك. هل ينقص شيء؟"],
        ["A","Ja, Sie brauchen noch eine Bescheinigung vom Arbeitgeber.","نعم، تحتاج أيضاً شهادة من صاحب العمل.","vom = von dem (Dativ)."],
        ["Y","Kein Problem, ich bringe sie nächste Woche mit.","لا مشكلة، سأحضرها الأسبوع القادم.","mitbringen منفصل: ich bringe sie mit. المضارع للمستقبل شائع جداً."]
      ]},
    { id:"bewerbung", t:"Vorstellungsgespräch — مقابلة عمل", ar:"مقابلة عمل بالألمانية",
      lines:[
        ["A","Erzählen Sie bitte etwas über sich.","حدثنا عن نفسك من فضلك."],
        ["Y","Ich arbeite seit drei Jahren im Vertrieb.","أعمل في المبيعات منذ ثلاث سنوات.","Vertrieb = المبيعات. im = in dem."],
        ["A","Warum möchten Sie bei uns arbeiten?","لماذا تريد العمل لدينا؟"],
        ["Y","Weil Ihre Firma einen sehr guten Ruf hat.","لأن شركتكم لها سمعة ممتازة.","weil: الفعل يذهب لآخر الجملة! (weil ... hat)"],
        ["A","Was sind Ihre Stärken?","ما نقاط قوتك؟"],
        ["Y","Ich bin zuverlässig, teamfähig und lerne schnell.","أنا موثوق، أحب العمل الجماعي وأتعلم بسرعة.","zuverlässig: z = تس، -ig = Ich-Laut."],
        ["A","Wann könnten Sie anfangen?","متى يمكنك البدء؟","könnten = Konjunktiv II (مهذب)."],
        ["Y","Ich könnte ab nächstem Monat anfangen.","يمكنني البدء من الشهر القادم.","ab + Dativ: ab nächstem Monat. anfangen في الآخر."]
      ]},
    { id:"telefon", t:"am Telefon — مكالمة لأخذ موعد", ar:"حجز موعد بالهاتف",
      lines:[
        ["A","Praxis Dr. Weber, guten Tag.","عيادة د. فيبر، نهارك سعيد."],
        ["Y","Guten Tag, hier spricht Ahmad Ali. Ich möchte einen Termin vereinbaren.","نهارك سعيد، معك أحمد علي. أريد حجز موعد.","hier spricht + الاسم = معك فلان. einen Termin vereinbaren = يحجز موعداً."],
        ["A","Waren Sie schon einmal bei uns?","هل كنت عندنا من قبل؟","waren = ماضي sein (Präteritum)."],
        ["Y","Nein, ich bin zum ersten Mal hier.","لا، هذه أول مرة.","zum ersten Mal = لأول مرة."],
        ["A","Ginge es am Donnerstag um vierzehn Uhr?","هل يناسب الخميس الساعة الثانية؟"],
        ["Y","Leider nicht. Haben Sie vielleicht einen Termin am Vormittag?","للأسف لا. هل عندكم موعد قبل الظهر؟","Leider = للأسف (مهم للرفض المهذب)."],
        ["A","Freitag um neun Uhr?","الجمعة الساعة التاسعة؟"],
        ["Y","Ja, das geht. Können Sie das bitte wiederholen?","نعم، هذا ممكن. هل يمكنك تكرار ذلك؟","wiederholen = يكرر (جملة منقذة!)."]
      ]}
  ],
  grammar: [
    { t:"الفعل في المرتبة الثانية (V2)", ar:"في الجملة الخبرية <b>الفعل المصرّف دائماً في المرتبة الثانية</b>، مهما كان أول شيء في الجملة.<br>Ich <b>gehe</b> heute ins Kino. ← Heute <b>gehe</b> ich ins Kino.",
      ex:[["Ich lerne jeden Tag Deutsch.","أتعلم الألمانية كل يوم."],["Jeden Tag lerne ich Deutsch.","كل يوم أتعلم الألمانية."],["Morgen fahre ich nach Hamburg.","غداً أسافر إلى هامبورغ."]]},
    { t:"الجملة الجانبية: الفعل في الآخر", ar:"بعد <b>weil, dass, wenn, ob, obwohl</b> يذهب الفعل المصرف إلى <b>آخر الجملة</b>.<br>Ich lerne Deutsch, weil ich in Deutschland <b>arbeite</b>.",
      ex:[["Ich bleibe zu Hause, weil ich krank bin.","أبقى في البيت لأني مريض."],["Ich glaube, dass er recht hat.","أعتقد أنه محق."],["Wenn ich Zeit habe, rufe ich dich an.","عندما يكون لدي وقت سأتصل بك."]]},
    { t:"Akkusativ و Dativ", ar:"<b>Akkusativ</b> (المفعول به / بعد für, durch, ohne, gegen): der → <b>den</b> ، ein → <b>einen</b>. الباقي لا يتغير.<br><b>Dativ</b> (بعد mit, bei, von, zu, aus, seit, nach): der → <b>dem</b> ، die → <b>der</b> ، das → <b>dem</b> ، الجمع → <b>den + n</b>.",
      ex:[["Ich kaufe einen Tisch.","أشتري طاولة. (der Tisch → einen)"],["Ich fahre mit dem Bus.","أسافر بالباص. (der Bus → dem)"],["Ich wohne bei meiner Schwester.","أسكن عند أختي. (die → meiner)"],["Das Geschenk ist für den Vater.","الهدية للأب."]]},
    { t:"الماضي التام Perfekt", ar:"الماضي في الكلام اليومي: <b>haben/sein + Partizip II في آخر الجملة</b>.<br><b>sein</b> مع أفعال الحركة وتغير الحال (gehen, fahren, kommen, bleiben). الباقي <b>haben</b>.",
      ex:[["Ich habe gestern Fußball gespielt.","لعبت كرة القدم أمس."],["Wir sind nach Berlin gefahren.","سافرنا إلى برلين."],["Hast du schon gegessen?","هل أكلت بعد؟"],["Er ist zu Hause geblieben.","بقي في البيت."]]},
    { t:"الأفعال المساعدة Modalverben", ar:"können (يستطيع)، müssen (يجب)، wollen (يريد)، möchten (يود)، dürfen (مسموح)، sollen (ينبغي).<br>المساعد في المرتبة الثانية، والفعل الأصلي <b>بالمصدر في الآخر</b>.",
      ex:[["Ich kann gut kochen.","أستطيع الطبخ جيداً."],["Du musst morgen früh aufstehen.","يجب أن تستيقظ باكراً غداً."],["Darf ich hier rauchen?","هل مسموح أن أدخن هنا؟"],["Wir möchten einen Tisch reservieren.","نود حجز طاولة."]]},
    { t:"الأفعال المنفصلة", ar:"أفعال لها بادئة (an, auf, mit, ein, aus...) <b>تنفصل وتذهب البادئة لآخر الجملة</b>: anrufen → Ich <b>rufe</b> dich <b>an</b>.<br>مع Modalverb تبقى ملتصقة في الآخر: Ich muss dich <b>anrufen</b>.",
      ex:[["Ich stehe um sieben Uhr auf.","أستيقظ الساعة السابعة. (aufstehen)"],["Der Zug kommt um acht an.","القطار يصل الساعة الثامنة. (ankommen)"],["Kaufst du heute ein?","هل تتسوق اليوم؟ (einkaufen)"],["Ich möchte mitkommen.","أريد أن آتي معكم."]]},
    { t:"Wechselpräpositionen: أين؟ / إلى أين؟", ar:"in, an, auf, unter, über, vor, hinter, neben, zwischen:<br><b>Wo?</b> (أين — ثبات) → <b>Dativ</b>: Ich bin <b>im</b> Büro.<br><b>Wohin?</b> (إلى أين — حركة) → <b>Akkusativ</b>: Ich gehe <b>ins</b> Büro.",
      ex:[["Das Buch liegt auf dem Tisch.","الكتاب على الطاولة. (Wo → Dativ)"],["Ich lege das Buch auf den Tisch.","أضع الكتاب على الطاولة. (Wohin → Akk)"],["Wir sind im Kino.","نحن في السينما."],["Wir gehen ins Kino.","نذهب إلى السينما."]]},
    { t:"Konjunktiv II للأدب", ar:"لتكون مهذباً جداً: <b>würde, könnte, hätte, wäre</b>.<br>Ich <b>hätte gern</b>... (أود) — <b>Könnten Sie</b>...? (هل يمكنك) — Das <b>wäre</b> toll (سيكون رائعاً).",
      ex:[["Könnten Sie mir bitte helfen?","هل يمكنك مساعدتي من فضلك؟"],["Ich hätte gern ein Glas Wasser.","أود كأس ماء."],["Würden Sie das bitte wiederholen?","هل تكرر ذلك من فضلك؟"],["Es wäre schön, wenn du kommst.","سيكون جميلاً لو أتيت."]]}
  ],
  vocab: [
    ["der Termin","موعد"],["die Wohnung","شقة"],["das Amt","الدائرة الرسمية"],["der Ausweis","الهوية"],["die Miete","الإيجار"],["der Vertrag","العقد"],["die Rechnung","الفاتورة"],["das Gehalt","الراتب"],["die Arbeit","العمل"],["der Arbeitgeber","صاحب العمل"],["die Bewerbung","طلب التوظيف"],["der Lebenslauf","السيرة الذاتية"],["das Zeugnis","الشهادة"],["die Erfahrung","الخبرة"],["der Kunde","الزبون"],["die Besprechung","الاجتماع"],["das Krankenhaus","المستشفى"],["der Arzt","الطبيب"],["die Apotheke","الصيدلية"],["das Rezept","الوصفة"],["die Krankenkasse","التأمين الصحي"],["der Zug","القطار"],["die Haltestelle","موقف الباص"],["der Bahnhof","محطة القطار"],["das Ticket","التذكرة"],["die Straße","الشارع"],["der Schlüssel","المفتاح"],["die Küche","المطبخ"],["das Zimmer","الغرفة"],["das Bad","الحمام"],["der Kühlschrank","الثلاجة"],["die Waschmaschine","الغسالة"],["das Brötchen","خبز صغير"],["die Milch","الحليب"],["der Strom","الكهرباء"],["das Gas","الغاز"],["die Erfahrung","الخبرة"],["der Unterricht","الدرس/الحصة"],["die Prüfung","الامتحان"],["das Wetter","الطقس"]
  ],
  phrases: [
    ["Wie bitte?","عفواً؟ (لم أفهم)"],["Können Sie das bitte wiederholen?","هل يمكنك التكرار من فضلك؟"],["Sprechen Sie bitte langsamer.","تكلم أبطأ من فضلك."],["Ich habe das nicht verstanden.","لم أفهم ذلك."],["Was bedeutet das?","ماذا يعني هذا؟"],["Wie sagt man das auf Deutsch?","كيف يقال هذا بالألمانية؟"],["Das ist mir egal.","لا يهمني."],["Keine Ahnung.","لا فكرة لدي."],["Das stimmt.","هذا صحيح."],["Genau!","بالضبط!"],["Ich bin dafür.","أنا موافق."],["Meiner Meinung nach...","برأيي..."],["Es tut mir leid.","أنا آسف."],["Kein Problem.","لا مشكلة."],["Schönes Wochenende!","عطلة سعيدة!"],["Gute Besserung!","شفاء عاجل!"],["Viel Erfolg!","بالتوفيق!"],["Ich freue mich darauf.","أنا متشوق لذلك."],["Wie geht's dir?","كيف حالك؟"],["Alles klar.","كل شيء واضح / تمام."],["Moment, bitte.","لحظة من فضلك."],["Darf ich etwas fragen?","هل يمكنني أن أسأل شيئاً؟"],["Ich hätte eine Frage.","عندي سؤال."],["Das klingt gut.","هذا يبدو جيداً."],["Bis später!","إلى اللقاء لاحقاً!"]
  ]
},

/* ======================= TÜRKÇE ======================= */
tr: {
  name: "Türkçe", ar: "التركية", flag: "🇹🇷", code: "tr-TR",
  sounds: [
    { id:"tr-abc", t:"الحروف الخاصة", ipa:"ı ö ü ş ç c ğ",
      ar:"التركي يُقرأ كما يُكتب! الحروف الخاصة:<br><b>ı</b> (بدون نقطة) = صوت بين الكسرة والضمة، مثل «ـِ» عميقة: kız (بنت).<br><b>ö، ü</b> مثل الألماني. <b>ş = ش</b>، <b>ç = تش</b>، <b>c = ج</b> (cami = جامع)، <b>ğ</b> = تطيل الحركة قبلها: dağ = «دااا».",
      words:["kız","ışık","göz","gül","şeker","çay","cami","dağ","değil","teşekkür"],
      s:["Teşekkür ederim.","Bir çay lütfen.","Bu kız çok güzel."] },
    { id:"tr-harm", t:"التناغم الصوتي", ipa:"e/a — i/ı/ü/u",
      ar:"اللواحق تتغير حسب آخر حركة في الكلمة: بعد <b>e, i, ö, ü</b> نستخدم <b>-ler, -de</b>. بعد <b>a, ı, o, u</b> نستخدم <b>-lar, -da</b>.<br>ev → evler (بيوت)، kitap → kitaplar (كتب).",
      words:["evler","kitaplar","evde","okulda","gözler","arabalar"],
      s:["Kitaplar masada.","Çocuklar evde.","Arabalar çok hızlı."] }
  ],
  dialogs: [
    { id:"tr-tanis", t:"Tanışma — التعارف", ar:"تعارف بسيط",
      lines:[
        ["A","Merhaba! Adın ne?","مرحبا! ما اسمك؟","Adın = اسمك (ad + ın)."],
        ["Y","Merhaba! Benim adım Ahmet.","مرحبا! اسمي أحمد.","adım = اسمي (ad + ım)."],
        ["A","Nerelisin?","من أين أنت؟"],
        ["Y","Deir ez-Zorluyum, Suriyeliyim. Sen nerelisin?","أنا من دير الزور، سوري. وأنت من أين؟","-li = منسوب إلى، -yim = أنا."],
        ["A","Ben İstanbulluyum. Memnun oldum.","أنا من إسطنبول. تشرفت."],
        ["Y","Ben de memnun oldum.","وأنا تشرفت أيضاً.","de = أيضاً."]
      ]},
    { id:"tr-cafe", t:"Kafede — في المقهى", ar:"طلب في مقهى",
      lines:[
        ["A","Hoş geldiniz! Ne alırsınız?","أهلاً وسهلاً! ماذا تأخذ؟"],
        ["Y","Hoş bulduk. Bir çay, lütfen.","أهلاً بك. شاي واحد من فضلك.","Hoş bulduk = الرد على Hoş geldiniz."],
        ["A","Şekerli mi, şekersiz mi?","مع سكر أم بدون؟","-li = مع، -siz = بدون. mi = أداة السؤال."],
        ["Y","Şekersiz, lütfen. Hesap ne kadar?","بدون سكر من فضلك. كم الحساب؟"],
        ["A","On lira.","عشر ليرات."],
        ["Y","Buyurun. Teşekkür ederim!","تفضل. شكراً!"]
      ]}
  ],
  grammar: [
    { t:"الضمائر و«أنا/أنت» كلاحقة", ar:"التركية تلصق الضمير بآخر الكلمة: öğretmen<b>im</b> (أنا مدرس)، öğretmen<b>sin</b> (أنت مدرس)، öğretmen (هو مدرس).",
      ex:[["Ben öğrenciyim.","أنا طالب."],["Sen yorgunsun.","أنت متعب."],["O doktor.","هو طبيب."]]},
    { t:"في / من / إلى", ar:"<b>-de/-da</b> = في (evde = في البيت). <b>-den/-dan</b> = من (evden). <b>-e/-a</b> = إلى (eve = إلى البيت).",
      ex:[["Evdeyim.","أنا في البيت."],["Okuldan geliyorum.","أنا قادم من المدرسة."],["İstanbul'a gidiyorum.","أنا ذاهب إلى إسطنبول."]]},
    { t:"المضارع المستمر -iyor", ar:"الفعل + <b>-iyor</b> + الضمير: gel<b>iyor</b>um (أنا آتٍ)، yap<b>ıyor</b>sun (أنت تفعل).",
      ex:[["Ne yapıyorsun?","ماذا تفعل؟"],["Türkçe öğreniyorum.","أتعلم التركية."],["Çalışıyorum.","أعمل."]]},
    { t:"السؤال بـ mi", ar:"أداة السؤال <b>mi / mı / mu / mü</b> تأتي بعد الكلمة المسؤول عنها وتتبع التناغم.",
      ex:[["Türk müsün?","هل أنت تركي؟"],["Bu ev büyük mü?","هل هذا البيت كبير؟"],["Çay ister misin?","هل تريد شاي؟"]]}
  ],
  phrases: [
    ["Merhaba","مرحبا"],["Günaydın","صباح الخير"],["İyi akşamlar","مساء الخير"],["Nasılsın?","كيف حالك؟"],["İyiyim, teşekkürler","بخير، شكراً"],["Lütfen","من فضلك"],["Teşekkür ederim","شكراً جزيلاً"],["Evet / Hayır","نعم / لا"],["Anlamadım","لم أفهم"],["Tekrar eder misiniz?","هل تعيد من فضلك؟"],["Ne kadar?","بكم؟"],["Nerede?","أين؟"],["Tuvalet nerede?","أين الحمام؟"],["Yardım eder misiniz?","هل تساعدني؟"],["Türkçe bilmiyorum","لا أعرف التركية"],["Biraz Türkçe konuşuyorum","أتكلم القليل من التركية"],["Afedersiniz","عفواً"],["Kolay gelsin","يعطيك العافية"],["Görüşürüz","نلتقي لاحقاً"],["Hoşça kal","مع السلامة"]
  ]
},

/* ======================= FRANÇAIS ======================= */
fr: {
  name: "Français", ar: "الفرنسية", flag: "🇫🇷", code: "fr-FR",
  sounds: [
    { id:"fr-nasal", t:"الحركات الأنفية", ipa:"/ɑ̃/ /ɔ̃/ /ɛ̃/",
      ar:"الـ n و m بعد الحركة في آخر المقطع <b>لا تُلفظ</b> بل تجعل الحركة تخرج من الأنف:<br><b>an/en</b> = «آن» أنفية (enfant). <b>on</b> = «أون» أنفية (bonjour). <b>in/ain/un</b> = «إن» أنفية (pain, vin).",
      words:["enfant","temps","bonjour","maison","pain","vin","un","bien","français","comment"],
      s:["Bonjour, comment allez-vous?","Un bon vin blanc.","Mon enfant parle français."] },
    { id:"fr-u", t:"U و OU", ipa:"/y/ – /u/",
      ar:"<b>u</b> = مثل ü الألماني: قل «ي» ودوّر شفتيك (tu, rue). <b>ou</b> = «و» عادية (tout, nous).<br>tu (أنت) ≠ tout (كل)، rue (شارع) ≠ roue (عجلة).",
      pairs:[["tu","tout"],["rue","roue"],["dessus","dessous"],["vu","vous"]],
      s:["Tu habites dans cette rue?","Nous voulons du jus."] },
    { id:"fr-r", t:"حرف R وحروف النهاية", ipa:"/ʁ/",
      ar:"الـ R الفرنسية <b>قريبة من «غ»</b> خفيفة من الحلق: Paris, merci.<br>⚠️ <b>معظم الحروف الساكنة في آخر الكلمة لا تُلفظ</b>: petit = «بتي»، Paris = «باغي»، vous = «ڤو». و e في الآخر صامتة: table = «تابل».",
      words:["merci","Paris","rouge","très","petit","vous","beaucoup","table","grand","trois"],
      s:["Merci beaucoup!","Paris est très grand.","Trois petits croissants, s'il vous plaît."] },
    { id:"fr-liaison", t:"الوصل Liaison", ipa:"vous‿avez",
      ar:"الحرف الأخير الصامت <b>يُلفظ إذا جاءت بعده كلمة تبدأ بحركة</b>: vous avez = «ڤوزاڤيه»، les amis = «ليزامي»، un enfant = «أنْنانفان».",
      s:["Vous avez des enfants?","Les amis sont ici.","C'est un homme intelligent."] }
  ],
  dialogs: [
    { id:"fr-pres", t:"Se présenter — التعارف", ar:"تقديم نفسك",
      lines:[
        ["A","Bonjour! Comment tu t'appelles?","مرحبا! ما اسمك؟","s'appeler: فعل انعكاسي — je m'appelle."],
        ["Y","Bonjour! Je m'appelle Ahmad.","مرحبا! اسمي أحمد."],
        ["A","Tu viens d'où?","من أين أنت؟"],
        ["Y","Je viens de Deir ez-Zor, en Syrie. Et toi?","أنا من دير الزور في سوريا. وأنت؟"],
        ["A","Je suis de Lyon. Enchanté!","أنا من ليون. تشرفت!","Enchanté = تشرفت (أنفية en)."],
        ["Y","Enchanté aussi!","وأنا تشرفت أيضاً!"]
      ]},
    { id:"fr-boul", t:"À la boulangerie — عند الخباز", ar:"شراء الخبز",
      lines:[
        ["A","Bonjour, monsieur. Vous désirez?","صباح الخير سيدي. ماذا تريد؟"],
        ["Y","Bonjour. Je voudrais une baguette, s'il vous plaît.","صباح الخير. أريد باغيت من فضلك.","Je voudrais = أود (مهذب)."],
        ["A","Et avec ceci?","وماذا أيضاً؟"],
        ["Y","Deux croissants aussi. C'est combien?","وأيضاً قطعتي كرواسون. بكم؟"],
        ["A","Ça fait trois euros.","المجموع ثلاثة يورو."],
        ["Y","Voilà. Merci, bonne journée!","تفضل. شكراً، نهارك سعيد!"]
      ]}
  ],
  grammar: [
    { t:"être و avoir", ar:"<b>être</b> = يكون: je suis, tu es, il est, nous sommes, vous êtes, ils sont.<br><b>avoir</b> = يملك: j'ai, tu as, il a, nous avons, vous avez, ils ont.",
      ex:[["Je suis fatigué.","أنا متعب."],["J'ai deux enfants.","عندي ولدان."],["Nous sommes à Paris.","نحن في باريس."]]},
    { t:"المذكر والمؤنث", ar:"<b>le / un</b> للمذكر، <b>la / une</b> للمؤنث، <b>les / des</b> للجمع. قبل حركة: <b>l'</b>.",
      ex:[["le livre, la table","الكتاب، الطاولة"],["un homme, une femme","رجل، امرأة"],["l'école, les amis","المدرسة، الأصدقاء"]]},
    { t:"النفي ne ... pas", ar:"نحيط الفعل بـ <b>ne ... pas</b>. في الكلام اليومي غالباً تسقط ne.",
      ex:[["Je ne comprends pas.","لا أفهم."],["Il n'est pas ici.","هو ليس هنا."],["Je ne parle pas bien français.","لا أتكلم الفرنسية جيداً."]]}
  ],
  phrases: [
    ["Bonjour","صباح الخير / مرحبا"],["Bonsoir","مساء الخير"],["Salut","أهلاً (غير رسمي)"],["Ça va?","كيف الحال؟"],["Ça va bien, merci","بخير، شكراً"],["S'il vous plaît","من فضلك"],["Merci beaucoup","شكراً جزيلاً"],["Oui / Non","نعم / لا"],["Excusez-moi","عفواً"],["Je ne comprends pas","لا أفهم"],["Pouvez-vous répéter?","هل يمكنك التكرار؟"],["Parlez plus lentement, s'il vous plaît","تكلم أبطأ من فضلك"],["Où sont les toilettes?","أين الحمام؟"],["Combien ça coûte?","كم يكلف؟"],["Je voudrais...","أود..."],["D'accord","موافق"],["Pas de problème","لا مشكلة"],["À bientôt","إلى اللقاء قريباً"],["Au revoir","مع السلامة"],["Bonne journée","نهارك سعيد"]
  ]
}
};

/* ======================= العربية ======================= */
const ARABIC = {
  lessons: [
    { t:"الإعراب: المعرب والمبني", body:
      "<p><b>المعرب</b>: كلمة يتغير آخرها حسب موقعها في الجملة. <b>المبني</b>: كلمة يبقى آخرها ثابتاً دائماً.</p>"+
      "<ul><li><b>المبنيات</b>: الضمائر (هو، أنتَ)، أسماء الإشارة (هذا)، الأسماء الموصولة (الذي)، أسماء الاستفهام (مَن، متى)، الفعل الماضي، فعل الأمر، الحروف.</li><li><b>المعربات</b>: معظم الأسماء + الفعل المضارع.</li></ul>"+
      "<p><b>علامات الإعراب الأصلية</b>: الرفع ← الضمة، النصب ← الفتحة، الجر ← الكسرة، الجزم ← السكون.</p>",
      ex:["جاءَ الطالبُ","رأيتُ الطالبَ","سلّمتُ على الطالبِ","لم يذهبْ"] },
    { t:"المرفوعات", body:
      "<ul><li><b>الفاعل</b>: من قام بالفعل — <i>نجحَ الطالبُ</i>.</li><li><b>نائب الفاعل</b>: بعد الفعل المبني للمجهول — <i>كُتِبَ الدرسُ</i>.</li><li><b>المبتدأ والخبر</b>: <i>العلمُ نورٌ</i>.</li><li><b>اسم كان وأخواتها</b>: <i>كان الجوُّ جميلاً</i>.</li><li><b>خبر إنّ وأخواتها</b>: <i>إنّ اللهَ غفورٌ</i>.</li></ul>"+
      "<p>✍️ مثال إعراب: <b>نجحَ الطالبُ</b>: نجحَ: فعل ماضٍ مبني على الفتح. الطالبُ: فاعل مرفوع وعلامة رفعه الضمة الظاهرة على آخره.</p>",
      ex:["نجحَ الطالبُ","العلمُ نورٌ","كُتِبَ الدرسُ","إنّ اللهَ غفورٌ رحيمٌ"] },
    { t:"المنصوبات", body:
      "<ul><li><b>المفعول به</b>: <i>قرأتُ الكتابَ</i>.</li><li><b>خبر كان</b>: <i>كان الجوُّ جميلاً</i>.</li><li><b>اسم إنّ</b>: <i>إنّ العلمَ نافعٌ</i>.</li><li><b>الحال</b>: يبين هيئة صاحبه — <i>جاء الولدُ مسرعاً</i>.</li><li><b>المفعول المطلق</b>: <i>فرحتُ فرحاً كبيراً</i>.</li><li><b>المفعول لأجله</b>: <i>وقفتُ احتراماً للمعلم</i>.</li><li><b>الظرف</b>: <i>سافرتُ ليلاً</i>.</li><li><b>التمييز</b>: <i>اشتريتُ عشرين كتاباً</i>.</li></ul>",
      ex:["قرأتُ الكتابَ","جاءَ الولدُ مسرعاً","إنّ العلمَ نافعٌ","وقفتُ احتراماً للمعلمِ"] },
    { t:"المجرورات", body:
      "<p>الاسم يُجر في حالتين فقط:</p><ul><li><b>بعد حرف الجر</b>: مِن، إلى، عن، على، في، الباء، الكاف، اللام — <i>ذهبتُ إلى المدرسةِ</i>.</li><li><b>المضاف إليه</b>: <i>كتابُ الطالبِ</i> (الطالبِ مضاف إليه مجرور).</li></ul><p>وتتبعهما التوابع: النعت، العطف، التوكيد، البدل.</p>",
      ex:["ذهبتُ إلى المدرسةِ","هذا كتابُ الطالبِ","سلّمتُ على المعلمِ الجديدِ"] },
    { t:"المثنى والجمع والأسماء الخمسة", body:
      "<p><b>علامات الإعراب الفرعية</b> (ليست حركات بل حروف):</p><ul><li><b>المثنى</b>: رفع بالألف (المعلمان)، نصب وجر بالياء (المعلمَين).</li><li><b>جمع المذكر السالم</b>: رفع بالواو (المعلمون)، نصب وجر بالياء (المعلمِين).</li><li><b>جمع المؤنث السالم</b>: يُنصب بالكسرة بدل الفتحة — <i>رأيتُ المعلماتِ</i>.</li><li><b>الأسماء الخمسة</b> (أبو، أخو، حمو، فو، ذو): رفع بالواو، نصب بالألف، جر بالياء — <i>جاء أبوك، رأيت أباك، مررت بأبيك</i>.</li><li><b>الممنوع من الصرف</b>: يُجر بالفتحة — <i>مررتُ بأحمدَ</i>.</li></ul>",
      ex:["جاءَ المعلمون","رأيتُ المعلمَيْن","جاءَ أبوكَ","مررتُ بأحمدَ"] },
    { t:"إعراب الفعل المضارع", body:
      "<ul><li><b>مرفوع</b> بالضمة إذا لم يسبقه ناصب أو جازم: <i>يكتبُ</i>.</li><li><b>منصوب</b> بعد: أنْ، لنْ، كي، لام التعليل، حتى — <i>لن أتأخرَ</i>.</li><li><b>مجزوم</b> بعد: لمْ، لمّا، لا الناهية، لام الأمر، أدوات الشرط — <i>لم يكتبْ</i>.</li></ul>"+
      "<p><b>الأفعال الخمسة</b> (يكتبون، تكتبين...): ترفع بثبوت النون، وتنصب وتجزم بحذفها — <i>لم يكتبوا</i>.</p><p><b>المعتل الآخر</b> يجزم بحذف حرف العلة: <i>لم يمشِ، لم يدعُ، لم يسعَ</i>.</p>",
      ex:["الطالبُ يكتبُ الدرسَ","لن أتأخرَ","لم يكتبوا الواجب","لا تَنْسَ"] },
    { t:"كان وإنّ وأخواتهما", body:
      "<p><b>كان وأخواتها</b> (كان، أصبح، أضحى، ظلّ، أمسى، بات، صار، ليس، ما زال، ما دام): <b>ترفع المبتدأ وتنصب الخبر</b> — <i>أصبحَ الجوُّ بارداً</i>.</p>"+
      "<p><b>إنّ وأخواتها</b> (إنّ، أنّ، كأنّ، لكنّ، ليت، لعلّ): <b>تنصب المبتدأ وترفع الخبر</b> — <i>لعلّ الامتحانَ سهلٌ</i>.</p><p>🔸 للحفظ: «كان» عكس «إنّ».</p>",
      ex:["أصبحَ الجوُّ بارداً","ليسَ الطريقُ طويلاً","لعلّ الامتحانَ سهلٌ","كأنّ القمرَ مصباحٌ"] },
    { t:"متى نكتب الشدّة ـّ", body:
      "<p>الشدة = <b>حرفان متماثلان: الأول ساكن والثاني متحرك</b>، أُدغما في حرف واحد. (مدّ = مدْد).</p><ul>"+
      "<li><b>1. اللام الشمسية</b>: بعد «ال» إذا كان الحرف شمسياً يُشدد ولا تُلفظ اللام: <i>الشَّمس، النّور، الرّجل، الدّرس</i>. الحروف الشمسية: ت ث د ذ ر ز س ش ص ض ط ظ ل ن.</li>"+
      "<li><b>2. الفعل المضعّف</b>: <i>مدَّ، شدَّ، ردَّ، عدَّ، أحبَّ</i>.</li>"+
      "<li><b>3. أوزان فيها تضعيف</b>: فعَّل (درَّس، علَّم، كسَّر)، تفعَّل (تعلَّم)، والمبالغة فعّال (نجّار، خبّاز، رسّام).</li>"+
      "<li><b>4. الإدغام</b>: عند اجتماع نون ساكنة ونون: <i>إنّ، أنّ، لكنّ، ممّا (من+ما)، عمّا (عن+ما)</i>.</li>"+
      "<li><b>5. ياء النسب</b>: <i>سوريّ، عربيّ، مصريّ</i>.</li>"+
      "<li><b>6. إلحاق ضمير بحرف مماثل</b>: <i>درسْتُ + تُ</i>؟ لا — بل <i>سكَتُّ</i> (سكتْ+تُ)، <i>آمنّا</i> (آمنْ+نا).</li></ul>"+
      "<p>🔸 <b>اختبار سريع</b>: إذا سمعت الحرف «مضغوطاً» وأطول من المعتاد، فهو مشدد.</p>",
      ex:["الشَّمسُ مشرقةٌ","علَّمَ المعلمُ الطلابَ","أحبُّ النجّارَ","إنَّ الصبرَ مفتاحُ الفرج"] },
    { t:"همزة الوصل وهمزة القطع", body:
      "<p><b>همزة القطع (أ / إ)</b>: تُكتب وتُلفظ دائماً. في: الحروف (إنّ، أنْ)، ماضي الرباعي وأمره (أكرمَ، أكرِمْ)، المصدر الرباعي (إكرام)، المضارع للمتكلم (أكتبُ)، معظم الأسماء (أحمد، أم، أخ).</p>"+
      "<p><b>همزة الوصل (ا)</b>: تُلفظ في البداية فقط وتسقط في الوصل. في: «ال» التعريف، أمر الثلاثي (اكتبْ)، الخماسي والسداسي ماضياً وأمراً ومصدراً (انطلقَ، استخرجَ، استخراج)، وأسماء محفوظة: ابن، ابنة، اسم، امرأة، اثنان.</p>"+
      "<p>🔸 <b>الحيلة</b>: ضع «و» قبل الكلمة. إذا لُفظت الهمزة (وأكرمَ) فهي قطع. إذا سقطت (واستخرجَ = وَسْتخرج) فهي وصل.</p>",
      ex:["أكرمَ الرجلُ ضيفَهُ","استخرجَ الطالبُ الجواب","اكتبْ اسمكَ","إنّ الأمَّ مدرسةٌ"] },
    { t:"التاء المربوطة والمفتوحة", body:
      "<p><b>التاء المربوطة (ة/ـة)</b>: في آخر الأسماء، وتُلفظ <b>هاءً عند الوقف</b>: مدرسة، فاطمة، قضاة.</p><p><b>التاء المفتوحة (ت)</b>: تُلفظ تاءً دائماً: في الأفعال (كتبَتْ، سكت)، جمع المؤنث السالم (معلمات)، الأسماء الثلاثية الساكنة الوسط (بيْت، صوْت، وقْت).</p><p>🔸 <b>الحيلة</b>: قف على الكلمة. إذا صارت «ه» فهي مربوطة (مدرسه). إذا بقيت «ت» فهي مفتوحة (بيت).</p>",
      ex:["ذهبَتْ فاطمةُ إلى المدرسةِ","هذا بيتٌ جميلٌ","المعلماتُ مجتهداتٌ"] },
    { t:"الألف اللينة (ا / ى)", body:
      "<p><b>في الفعل الثلاثي</b>: ارجع للمضارع أو المصدر. إذا كان أصلها واو تُكتب ممدودة (دعا ← يدعو)، وإذا كان أصلها ياء تُكتب مقصورة (رمى ← يرمي، مشى ← يمشي).</p><p><b>فوق الثلاثي</b>: تُكتب مقصورة «ى» إلا إذا سبقتها ياء: استدعى، مستشفى — لكن: أحيا، دنيا، زوايا.</p><p><b>في الحروف</b>: ممدودة إلا أربعة: إلى، على، حتى، بلى.</p>",
      ex:["دعا المعلمُ الطلابَ","مشى الولدُ إلى المستشفى","ذهبتُ إلى السوقِ"] }
  ],
  quiz: [
    { q:"ما إعراب «الطالبُ» في: نجحَ الطالبُ؟", o:["فاعل مرفوع","مبتدأ مرفوع","مفعول به منصوب","نائب فاعل"], a:0, e:"جاء بعد فعل مبني للمعلوم وقام بالفعل، فهو فاعل مرفوع بالضمة." },
    { q:"ما إعراب «الكتابَ» في: قرأتُ الكتابَ؟", o:["فاعل","مفعول به منصوب","خبر","حال"], a:1, e:"وقع عليه فعل القراءة: مفعول به منصوب بالفتحة." },
    { q:"ما إعراب «بارداً» في: أصبح الجوُّ بارداً؟", o:["حال منصوب","مفعول به","خبر أصبح منصوب","تمييز"], a:2, e:"أصبح من أخوات كان: ترفع الاسم وتنصب الخبر." },
    { q:"ما إعراب «العلمَ» في: إنّ العلمَ نورٌ؟", o:["اسم إنّ منصوب","مبتدأ مرفوع","مفعول به","خبر إنّ"], a:0, e:"إنّ تنصب المبتدأ ويسمى اسمها." },
    { q:"ما إعراب «مسرعاً» في: جاء الولدُ مسرعاً؟", o:["مفعول مطلق","حال منصوب","نعت","ظرف"], a:1, e:"يبيّن هيئة الولد عند المجيء، فهو حال." },
    { q:"ما إعراب «الطالبِ» في: هذا كتابُ الطالبِ؟", o:["اسم مجرور بحرف جر","مضاف إليه مجرور","نعت مجرور","بدل"], a:1, e:"جاء بعد اسم مضاف (كتاب) بدون حرف جر." },
    { q:"ما علامة رفع «المعلمون»؟", o:["الضمة","الواو","الألف","ثبوت النون"], a:1, e:"جمع مذكر سالم يرفع بالواو." },
    { q:"الصواب: «رأيتُ ____»", o:["أبوك","أباك","أبيك"], a:1, e:"الأسماء الخمسة تنصب بالألف: أباك." },
    { q:"الصواب: «الطلاب لم ____ الواجب»", o:["يكتبون","يكتبوا","يكتبونَ"], a:1, e:"من الأفعال الخمسة، يجزم بحذف النون: لم يكتبوا." },
    { q:"«لن أتأخرَ» — الفعل أتأخرَ:", o:["مرفوع","منصوب بلن","مجزوم"], a:1, e:"لن حرف نصب." },
    { q:"«لا تَنْسَ» — علامة جزم الفعل:", o:["السكون","حذف حرف العلة","حذف النون"], a:1, e:"فعل معتل الآخر (ينسى) يجزم بحذف حرف العلة." },
    { q:"مررتُ بأحمد___ — ما الحركة الصحيحة؟", o:["ـِ (بأحمدِ)","ـَ (بأحمدَ)","ـُ (بأحمدُ)"], a:1, e:"أحمد ممنوع من الصرف، يجر بالفتحة نيابة عن الكسرة." },
    { q:"أي كلمة فيها لام شمسية (تُكتب شدة بعدها)؟", o:["القمر","الشمس","الكتاب","الباب"], a:1, e:"الشين حرف شمسي: الشَّمس، واللام لا تُلفظ." },
    { q:"أي كلمة يجب أن تُكتب فيها شدة؟", o:["كتب (فعل ماضٍ: كتَبَ)","درس (بمعنى علّم غيره)","ذهب","جلس"], a:1, e:"درّس على وزن فعّل (للتعليم)، والتضعيف يُكتب شدة: درَّسَ." },
    { q:"«نجار» صيغة مبالغة، كيف تُكتب؟", o:["نجَار","نجّار","نجاار"], a:1, e:"وزن فعّال فيه تضعيف العين: نجّار." },
    { q:"«سوري» — ياء النسب:", o:["سوري (بدون شدة)","سوريّ (بشدة)"], a:1, e:"ياء النسب مشددة: سوريّ، عربيّ." },
    { q:"«مِن + ما» تُكتب:", o:["من ما","مِمّا","ممى"], a:1, e:"إدغام النون في الميم: مِمّا." },
    { q:"همزة «استخرج»:", o:["همزة قطع","همزة وصل"], a:1, e:"ماضي سداسي ← همزة وصل (وَسْتخرج)." },
    { q:"همزة «أكرم»:", o:["همزة قطع","همزة وصل"], a:0, e:"ماضي رباعي ← همزة قطع (وأكرم)." },
    { q:"همزة «اسم»:", o:["همزة قطع","همزة وصل"], a:1, e:"من الأسماء العشرة المحفوظة بهمزة وصل." },
    { q:"الصواب:", o:["ذهبة فاطمة","ذهبت فاطمة"], a:1, e:"تاء التأنيث في الفعل مفتوحة دائماً." },
    { q:"الصواب:", o:["دعى","دعا"], a:1, e:"أصلها واو (يدعو) فتُكتب ممدودة." },
    { q:"الصواب:", o:["مشا","مشى"], a:1, e:"أصلها ياء (يمشي) فتُكتب مقصورة." },
    { q:"«كان الطقسُ ____»", o:["جميلٌ","جميلاً","جميلٍ"], a:1, e:"خبر كان منصوب." }
  ]
};

/* ======================= خطة الأسبوع (إنجليزي) ======================= */
const PLAN = [
  { day:1, t:"الأصوات الغائبة عن العربية", tasks:[
    {lang:"en",type:"sound",id:"pb",t:"درس P و B — كرر كل زوج 5 مرات"},
    {lang:"en",type:"sound",id:"fv",t:"درس F و V"},
    {lang:"en",type:"dialog",id:"intro",t:"محادثة: التعارف (مرتين)"},
    {type:"note",t:"🎧 10 دقائق Shadowing: اسمع جملة → كررها فوراً مع نفس السرعة واللحن"}]},
  { day:2, t:"TH وثقة اللسان", tasks:[
    {lang:"en",type:"sound",id:"th",t:"درس TH (ث / ذ)"},
    {lang:"en",type:"sound",id:"pb",t:"مراجعة P و B"},
    {lang:"en",type:"dialog",id:"coffee",t:"محادثة: في المقهى"},
    {type:"note",t:"🎙 سجل صوتك وأنت تقرأ 5 جمل واسمعه — قارنه بالناطق"}]},
  { day:3, t:"الحركات القصيرة والطويلة", tasks:[
    {lang:"en",type:"sound",id:"ii",t:"درس ship / sheep"},
    {lang:"en",type:"sound",id:"ae",t:"درس cat / cup / bed"},
    {lang:"en",type:"dialog",id:"dir",t:"محادثة: السؤال عن الطريق"},
    {lang:"en",type:"vocab",t:"كلمات صعبة اللفظ: 10 كلمات"}]},
  { day:4, t:"سر الطلاقة: الشوا والنبر", tasks:[
    {lang:"en",type:"sound",id:"schwa",t:"درس الشوا ونبر الكلمة"},
    {lang:"en",type:"grammar",t:"قواعد: الاختصارات والأشكال الضعيفة"},
    {lang:"en",type:"dialog",id:"small",t:"محادثة: دردشة مع زميل"}]},
  { day:5, t:"السواكن والنهايات", tasks:[
    {lang:"en",type:"sound",id:"cl",t:"تجمع السواكن (بدون إ)"},
    {lang:"en",type:"sound",id:"ed",t:"نهاية -ed"},
    {lang:"en",type:"dialog",id:"doc",t:"محادثة: عند الطبيب"},
    {lang:"en",type:"grammar",t:"قواعد: الماضي البسيط"}]},
  { day:6, t:"الكلام المتصل واللحن", tasks:[
    {lang:"en",type:"sound",id:"link",t:"الوصل: gonna, wanna"},
    {lang:"en",type:"sound",id:"into",t:"التنغيم"},
    {lang:"en",type:"dialog",id:"job",t:"محادثة: مقابلة عمل"}]},
  { day:7, t:"التلميع والمراجعة الشاملة", tasks:[
    {lang:"en",type:"sound",id:"silent",t:"الحروف الصامتة و R"},
    {lang:"en",type:"vocab",t:"كل الكلمات الصعبة — هدف: 85%+"},
    {type:"free",t:"تمرين حر: اقرأ فقرة كاملة بصوت عالٍ"},
    {type:"note",t:"🏆 أعد كل المحادثات بسرعة طبيعية — قارن نتائجك بأول يوم"}]}
];
