/* =========================================================
   مختبر اللفظ الإنجليزي — أصوات IPA، قاموس لفظ، قواعد، نبر، تمارين لسان
   ========================================================= */

/* k: v = حركة قصيرة/طويلة، d = حركة مزدوجة، c = ساكن.  hard = صعب على العرب */
const PHONEMES = [
  // ---- الحركات ----
  { s:"iː", k:"v", ar:"ـِي", ex:["see","eat","green","people"], hard:false, tip:"«ي» طويلة مع ابتسامة والشفاه مشدودة. مثل «فِيل» في feel." },
  { s:"ɪ", k:"v", ar:"ـِ", ex:["sit","big","fish","busy"], hard:true, tip:"كسرة قصيرة ومرتخية، الفم غير مشدود. أقصر وأخف من iː. sit ليست seat!" },
  { s:"e", k:"v", ar:"ـِ (إ)", ex:["bed","red","head","said"], hard:false, tip:"مثل «إ» في «إذا» لكن الفم مفتوح قليلاً. bed = «بِد»." },
  { s:"æ", k:"v", ar:"ـَ (آ ممالة)", ex:["cat","bad","man","apple"], hard:true, tip:"افتح فكك كثيراً وابتسم: بين «آ» و«إ». cat ليست «كِت» ولا «كات» عربية." },
  { s:"ʌ", k:"v", ar:"ـَ قصيرة", ex:["cup","love","money","but"], hard:true, tip:"فتحة عربية قصيرة سريعة من وسط الفم: cup = «كَب». لاحظ love تُكتب o وتُلفظ ʌ." },
  { s:"ɑː", k:"v", ar:"ـا طويلة", ex:["car","father","start","heart"], hard:false, tip:"ألف طويلة من خلف الفم، فم مفتوح: car = «كاا»." },
  { s:"ɒ", k:"v", ar:"ـُو قصيرة", ex:["hot","dog","stop","watch"], hard:true, tip:"(بريطاني) «أُ» قصيرة مع شفاه مدورة قليلاً. في الأمريكي تقترب من «آ»: hot = «هات»." },
  { s:"ɔː", k:"v", ar:"ـو طويلة مفتوحة", ex:["door","talk","water","caught"], hard:false, tip:"«أو» طويلة مع شفاه مدورة: talk = «توك» — الـ l صامتة." },
  { s:"ʊ", k:"v", ar:"ـُ", ex:["book","good","put","could"], hard:true, tip:"ضمة قصيرة مرتخية: book = «بُك». ليست «بوك» الطويلة." },
  { s:"uː", k:"v", ar:"ـُو", ex:["food","blue","shoe","school"], hard:false, tip:"«و» طويلة مع شفاه مدورة للأمام: food = «فوود»." },
  { s:"ə", k:"v", ar:"ـِ خفيفة جداً", ex:["about","banana","teacher","sofa"], hard:true, tip:"الشوا: أكثر صوت في الإنجليزي! صوت ضعيف مرتخٍ في المقاطع غير المنبورة. لا تلفظ الحرف المكتوب بوضوح." },
  { s:"ɜː", k:"v", ar:"ـِر (مثل ö)", ex:["bird","work","learn","world"], hard:true, tip:"شفاه محايدة، لسان في الوسط، ثم (في الأمريكي) R ملتفة: bird = «بِرد» بدون كسرة واضحة." },
  // ---- الحركات المزدوجة ----
  { s:"eɪ", k:"d", ar:"ـاي (إيْ)", ex:["day","name","great","eight"], hard:false, tip:"من «إ» إلى «ي»: day = «دِيْ». ليست «دي» القصيرة." },
  { s:"aɪ", k:"d", ar:"ـاي", ex:["my","time","right","buy"], hard:false, tip:"من «آ» إلى «ي»: time = «تايم»." },
  { s:"ɔɪ", k:"d", ar:"ـوي", ex:["boy","coin","enjoy","noise"], hard:false, tip:"من «أو» إلى «ي»: boy = «بوي»." },
  { s:"aʊ", k:"d", ar:"ـاو", ex:["now","house","about","town"], hard:false, tip:"من «آ» إلى «و»: house = «هاوس»." },
  { s:"əʊ", k:"d", ar:"ـو (أُوْ)", ex:["go","home","phone","know"], hard:true, tip:"تنزلق من شوا إلى «و»: go = «غُوْ». لا تجعلها «و» ثابتة. الأمريكي: oʊ." },
  { s:"ɪə", k:"d", ar:"ـِيَ", ex:["here","near","idea","beer"], hard:false, tip:"(بريطاني) من «إ» إلى شوا: here = «هِيَ». الأمريكي يلفظ R: «هِير»." },
  { s:"eə", k:"d", ar:"ـيَ", ex:["hair","where","care","there"], hard:false, tip:"(بريطاني) من «إ» إلى شوا: where = «وِيَ». الأمريكي: «وير»." },
  { s:"ʊə", k:"d", ar:"ـوَ", ex:["tour","pure","sure"], hard:false, tip:"(بريطاني) من «أُ» إلى شوا. نادر وكثيراً يُلفظ ɔː." },
  // ---- السواكن ----
  { s:"p", k:"c", ar:"پ", ex:["pen","happy","stop","people"], hard:true, tip:"شفتان مغلقتان ثم انفجار مع نفخة هواء قوية، الحنجرة لا تهتز. ليست B!" },
  { s:"b", k:"c", ar:"ب", ex:["bad","baby","job","rubber"], hard:false, tip:"مثل الباء العربية تماماً." },
  { s:"t", k:"c", ar:"ت", ex:["tea","water","cat","better"], hard:false, tip:"أخف من التاء العربية مع نفخة في بداية الكلمة. في الأمريكي بين حركتين تصير «د» خفيفة: water = «وادَر»." },
  { s:"d", k:"c", ar:"د", ex:["day","ladder","good","middle"], hard:false, tip:"مثل الدال، اللسان على اللثة لا على الأسنان." },
  { s:"k", k:"c", ar:"ك", ex:["cat","key","back","school"], hard:false, tip:"كاف مع نفخة هواء: cat. تُكتب c, k, ck, ch." },
  { s:"g", k:"c", ar:"گ (ج مصرية)", ex:["go","bag","again","ghost"], hard:false, tip:"مثل الجيم المصرية: go = «گو». ليست ج ولا غ." },
  { s:"f", k:"c", ar:"ف", ex:["fish","coffee","laugh","phone"], hard:false, tip:"مثل الفاء. تُكتب أيضاً ph و gh." },
  { s:"v", k:"c", ar:"ڤ", ex:["very","video","love","seven"], hard:true, tip:"مثل F مع اهتزاز الحنجرة: الأسنان العلوية على الشفة السفلى. ليست ف ولا و." },
  { s:"θ", k:"c", ar:"ث", ex:["think","three","bath","month"], hard:true, tip:"ث العربية تماماً! أخرج طرف اللسان بين الأسنان. لا تقلبها س أو ت." },
  { s:"ð", k:"c", ar:"ذ", ex:["this","they","mother","with"], hard:true, tip:"ذ العربية تماماً! لا تقلبها ز أو د. the, this, that, they..." },
  { s:"s", k:"c", ar:"س", ex:["sun","city","bus","science"], hard:false, tip:"مثل السين. c قبل e/i/y = s." },
  { s:"z", k:"c", ar:"ز", ex:["zoo","easy","dogs","is"], hard:false, tip:"مثل الزاي. كثير من s تُلفظ z: is, has, dogs, was." },
  { s:"ʃ", k:"c", ar:"ش", ex:["she","nation","sure","machine"], hard:false, tip:"مثل الشين. تُكتب sh, ti (nation), ci, s (sure), ch (machine)." },
  { s:"ʒ", k:"c", ar:"ژ", ex:["vision","usual","measure","garage"], hard:true, tip:"«ج» شامية ناعمة (مثل j الفرنسية): measure = «مِژَر». ليست ش ولا ج قاسية." },
  { s:"tʃ", k:"c", ar:"تش", ex:["chair","watch","teacher","nature"], hard:false, tip:"«تش» صوت واحد: chair. لا تقل «شير»." },
  { s:"dʒ", k:"c", ar:"ج", ex:["job","age","bridge","general"], hard:false, tip:"مثل الجيم الفصحى: job." },
  { s:"h", k:"c", ar:"هـ", ex:["hat","hello","behind"], hard:false, tip:"هاء خفيفة كأنك تنفخ على زجاج. صامتة في hour, honest." },
  { s:"m", k:"c", ar:"م", ex:["man","summer","time"], hard:false, tip:"مثل الميم." },
  { s:"n", k:"c", ar:"ن", ex:["no","dinner","sun"], hard:false, tip:"مثل النون." },
  { s:"ŋ", k:"c", ar:"نغ (بدون غ واضحة)", ex:["sing","long","thinking","English"], hard:true, tip:"نون من مؤخرة الفم (حيث تُلفظ الكاف). sing = «سِنْ» أنفية، لا تضف «غ» أو «ك» واضحة." },
  { s:"l", k:"c", ar:"ل", ex:["light","hello","feel","milk"], hard:false, tip:"في البداية لام عادية، في النهاية لام «غليظة» مثل لام «الله»: feel, milk." },
  { s:"r", k:"c", ar:"ر (ملتفة)", ex:["red","very","sorry","car"], hard:true, tip:"لا تضرب اللسان! اثنِ طرف اللسان للخلف دون أن يلمس شيئاً، الشفاه مدورة قليلاً. بعد حركة في البريطاني لا تُلفظ: car = «كاا»." },
  { s:"w", k:"c", ar:"و", ex:["we","water","one","quick"], hard:false, tip:"واو مع شفاه مدورة جداً. one تبدأ بـ w!" },
  { s:"j", k:"c", ar:"ي", ex:["yes","you","use","new"], hard:false, tip:"مثل الياء. يظهر في use = «يوز»، music = «ميوزك»." }
];

/* رموز IPA إضافية من القاموس → الرمز الأساسي */
const IPA_ALIAS = { "ɹ":"r","ɾ":"t","ɫ":"l","ɐ":"ʌ","ɛ":"e","ɚ":"ə","ɝ":"ɜː","ᵻ":"ɪ","ɑ":"ɑː","ɔ":"ɔː","i":"iː","u":"uː","oʊ":"əʊ","o":"əʊ","a":"æ","ɡ":"g","ʍ":"w","ɜ":"ɜː","ʉ":"uː","e̞":"e","r̩":"ər" };

function ipaTokens(ipa) {
  const syms = [...PHONEMES.map(p => p.s), ...Object.keys(IPA_ALIAS)].sort((a, b) => b.length - a.length);
  const out = []; let i = 0; const s = ipa.replace(/[\/\[\]()]/g, "").replace(/ˑ/g, "");
  let stress = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "ˈ") { out.push({ br: true, st: 2 }); i++; continue; }
    if (ch === "ˌ") { out.push({ br: true, st: 1 }); i++; continue; }
    if (ch === "." || ch === " " || ch === "‿") { out.push({ br: true, st: 0 }); i++; continue; }
    const m = syms.find(x => s.startsWith(x, i));
    if (m) {
      let sym = IPA_ALIAS[m] || m; i += m.length;
      if (s[i] === "ː") { i++; if (!sym.endsWith("ː") && PHONEMES.some(p => p.s === sym + "ː")) sym += "ː"; }
      if (m === "ɚ") { out.push({ s: "ə" }); out.push({ s: "r" }); continue; }
      out.push({ s: sym });
    } else i++;
  }
  // تجميع المقاطع
  const syl = []; let cur = { st: 0, ph: [] };
  out.forEach(t => { if (t.br) { if (cur.ph.length) syl.push(cur); cur = { st: t.st, ph: [] }; } else cur.ph.push(t.s); });
  if (cur.ph.length) syl.push(cur);
  return syl;
}
const phon = s => PHONEMES.find(p => p.s === s) || { s, ar: s, tip: "", k: "c" };
function arabicApprox(syl) {
  return syl.map(x => {
    let str = x.ph.map(s => phon(s).ar.split(" ")[0].replace(/[()]/g, "")).join("").replace(/ـ/g, "");
    return x.st === 2 ? `<b class="stress">${str}</b>` : str;
  }).join("<span class='sylsep'>·</span>");
}

/* ---------- قواعد التهجئة → اللفظ ---------- */
const PRON_RULES = [
  { t:"الـ e السحرية (Magic E)", ar:"إذا انتهت الكلمة بـ <b>حرف ساكن + e</b>، الـ e لا تُلفظ لكنها تجعل الحركة قبلها «تقول اسمها»: a → eɪ ، i → aɪ ، o → əʊ ، u → juː.",
    ex:[["hat","قبعة — æ"],["hate","يكره — eɪ"],["kit","عُدّة — ɪ"],["kite","طائرة ورق — aɪ"],["hop","يقفز — ɒ"],["hope","أمل — əʊ"],["cut","يقطع — ʌ"],["cute","لطيف — juː"]] },
  { t:"C و G: قاسية أم ناعمة؟", ar:"<b>c</b> قبل e, i, y = <b>s</b> (city, center)، وإلا = <b>k</b> (cat, cold).<br><b>g</b> قبل e, i, y = غالباً <b>dʒ</b> ج (age, giant)، وإلا = <b>g</b> (go, game). استثناءات: get, give, girl.",
    ex:[["city","مدينة"],["cycle","دورة"],["cold","بارد"],["giant","عملاق"],["energy","طاقة"],["garden","حديقة"],["get","يحصل"]] },
  { t:"‎-tion و ‎-sion و ‎-cian", ar:"<b>-tion</b> = «شِن» /ʃən/: nation. <b>-sion</b> بعد حركة = «ژِن» /ʒən/: vision، وبعد ساكن = «شِن»: mansion. <b>-cian</b> = «شِن»: musician. والنبر دائماً على المقطع الذي <b>قبلها</b> مباشرة.",
    ex:[["nation","أمة"],["information","معلومات"],["education","تعليم"],["decision","قرار"],["television","تلفاز"],["musician","موسيقي"],["expression","تعبير"]] },
  { t:"‎-ture و ‎-sure", ar:"<b>-ture</b> = «تشِر» /tʃər/: picture, future. <b>-sure</b> = «ژِر» /ʒər/: pleasure, measure.",
    ex:[["picture","صورة"],["future","مستقبل"],["nature","طبيعة"],["temperature","حرارة"],["pleasure","سرور"],["measure","يقيس"]] },
  { t:"GH: صامتة أم F؟", ar:"<b>gh</b> غالباً <b>صامتة</b>: night, daughter, though. أحياناً = <b>f</b>: laugh, enough, tough, cough. في البداية = g: ghost.",
    ex:[["night","ليل"],["daughter","ابنة"],["though","مع أن"],["laugh","يضحك"],["enough","كافٍ"],["tough","صعب"],["cough","سعال"],["ghost","شبح"]] },
  { t:"OUGH — الأشهر بالصعوبة", ar:"نفس التهجئة، لفظ مختلف! احفظها كلمة كلمة:<br>though /əʊ/ ، through /uː/ ، thought /ɔː/ ، tough /ʌf/ ، cough /ɒf/ ، bough /aʊ/ ، thorough /ə/.",
    ex:[["though","مع أن"],["through","عبر"],["thought","فكّر"],["tough","صعب"],["cough","سعال"],["thorough","شامل"],["bought","اشترى"]] },
  { t:"TH: ث أم ذ؟", ar:"<b>ð ذ</b> في الكلمات الوظيفية الصغيرة (the, this, that, they, then, there, with) وبين حركتين (mother, weather).<br><b>θ ث</b> في معظم الأسماء والأفعال والصفات (think, three, thank, birthday, math).",
    ex:[["the","أداة التعريف"],["they","هم"],["mother","أم"],["weather","طقس"],["think","يفكر"],["thank","يشكر"],["birthday","عيد ميلاد"],["healthy","صحي"]] },
  { t:"الحروف الصامتة الشائعة", ar:"<b>kn</b> → n (know) ، <b>wr</b> → r (write) ، <b>mb</b> في الآخر → m (climb) ، <b>-stle/-sten</b> → الـ t صامتة (castle, listen) ، <b>ps</b> → s (psychology) ، <b>h</b> صامتة في (hour, honest, honor).",
    ex:[["know","يعرف"],["write","يكتب"],["climb","يتسلق"],["listen","يستمع"],["castle","قلعة"],["psychology","علم النفس"],["honest","صادق"],["half","نصف"],["walk","يمشي"]] },
  { t:"‎-ed ثلاثة ألفاظ", ar:"<b>/ɪd/</b> بعد t و d فقط (wanted). <b>/t/</b> بعد الأصوات المهموسة p k f s ʃ tʃ θ (helped, looked). <b>/d/</b> في الباقي (played, cleaned).",
    ex:[["wanted","/ɪd/"],["needed","/ɪd/"],["helped","/t/"],["looked","/t/"],["washed","/t/"],["played","/d/"],["cleaned","/d/"],["changed","/d/"]] },
  { t:"‎-s / ‎-es ثلاثة ألفاظ", ar:"<b>/s/</b> بعد p t k f θ (cats, books). <b>/z/</b> بعد الأصوات المجهورة والحركات (dogs, plays). <b>/ɪz/</b> بعد s z ʃ ʒ tʃ dʒ (buses, watches, changes).",
    ex:[["cats","/s/"],["books","/s/"],["dogs","/z/"],["plays","/z/"],["buses","/ɪz/"],["watches","/ɪz/"],["changes","/ɪz/"]] },
  { t:"OO: طويلة أم قصيرة؟", ar:"<b>oo</b> غالباً /uː/ طويلة (food, moon, school). لكن قبل <b>k</b> وفي بعض الكلمات قصيرة /ʊ/ (book, look, good, foot). و blood, flood = /ʌ/!",
    ex:[["food","طعام"],["moon","قمر"],["school","مدرسة"],["book","كتاب"],["good","جيد"],["foot","قدم"],["blood","دم"]] },
  { t:"‎-le في آخر الكلمة", ar:"<b>-le</b> بعد ساكن = لام بدون حركة واضحة /əl/: table = «تيبْل»، little = «لِتْل». لا تقل «تيبِل».",
    ex:[["table","طاولة"],["little","صغير"],["people","ناس"],["simple","بسيط"],["middle","وسط"],["bottle","زجاجة"]] },
  { t:"كلمات يخطئ بها الجميع", ar:"تُكتب بطريقة وتُلفظ بطريقة مختلفة تماماً. استمع وكرر حتى 90%+.",
    ex:[["Wednesday","WENZ-day"],["comfortable","KUMF-tə-bəl"],["vegetable","VEJ-tə-bəl"],["clothes","KLOHZ"],["colonel","KUR-nəl"],["recipe","RES-ə-pee"],["queue","KYOO"],["iron","AI-ərn"],["women","WIM-in"],["choir","KWAI-ər"],["Leicester","LES-tər"],["epitome","i-PIT-ə-mee"]] }
];

/* ---------- النبر واللحن ---------- */
const STRESS_RULES = [
  { t:"نبر الكلمة: قاعدة الاسم والفعل", ar:"كلمات من مقطعين تُكتب نفس الشيء: <b>الاسم نبره على الأول، والفعل على الثاني</b>.<br><b>RE</b>cord (تسجيل) ← re<b>CORD</b> (يسجّل).",
    ex:[["a record — to record","اسم / فعل"],["a present — to present","هدية / يقدم"],["an object — to object","شيء / يعترض"],["a permit — to permit","تصريح / يسمح"],["an increase — to increase","زيادة / يزيد"],["a project — to project","مشروع / يعرض"]] },
  { t:"نبر الكلمة: اللواحق", ar:"<b>-tion, -sion, -ic, -ical, -ity, -ian</b>: النبر قبلها مباشرة (eco<b>NO</b>mic, elec<b>TRI</b>city).<br><b>-ee, -eer, -ese, -ique</b>: النبر عليها نفسها (employ<b>EE</b>, engi<b>NEER</b>, Japa<b>NESE</b>).<br>تغيّر النبر يغيّر الحركات: <b>PHO</b>tograph → pho<b>TO</b>graphy → photo<b>GRA</b>phic.",
    ex:[["photograph","PHO-to-graph"],["photography","pho-TOG-ra-phy"],["photographic","pho-to-GRAPH-ic"],["economy","e-CON-o-my"],["economic","e-co-NOM-ic"],["electricity","e-lec-TRI-ci-ty"],["engineer","en-gi-NEER"],["employee","em-ploy-EE"]] },
  { t:"الكلمات المركبة", ar:"الأسماء المركبة: النبر على <b>الجزء الأول</b>: <b>BLACK</b>board (سبورة) لكن a black <b>BOARD</b> (لوح أسود). <b>GREEN</b>house (دفيئة) لكن a green <b>HOUSE</b> (بيت أخضر).",
    ex:[["blackboard","سبورة"],["airport","مطار"],["bedroom","غرفة نوم"],["toothbrush","فرشاة أسنان"],["post office","مكتب بريد"],["swimming pool","مسبح"]] },
  { t:"نبر الجملة: كلمات المحتوى", ar:"الإنجليزية لغة <b>إيقاعية</b>: نشدد على كلمات المعنى (أسماء، أفعال، صفات، أحوال، أدوات النفي) ونُسرع ونُضعف الكلمات الوظيفية (a, the, to, of, and, can, was).<br>I <b>WANT</b> to <b>GO</b> to the <b>BEACH</b> on <b>SUN</b>day.",
    ex:[["I want to go to the beach on Sunday.","4 نبضات"],["She's been working in London for years.","4 نبضات"],["What do you want to do tonight?","تنزل في آخرها"],["I'd like a cup of tea and a piece of cake.","الإيقاع: da-DUM"]] },
  { t:"can مقابل can't", ar:"<b>can</b> في الجملة الإيجابية ضعيفة جداً /kən/ «كِن» والنبر على الفعل: I kən <b>SWIM</b>.<br><b>can't</b> قوية ومنبورة /kɑːnt/ أو /kænt/: I <b>CAN'T</b> swim. هذا يمنع سوء فهم كبير!",
    ex:[["I can swim.","كِن ضعيفة"],["I can't swim.","كانت قوية"],["She can speak three languages.","كِن ضعيفة"],["He can't come today.","كانت قوية"]] },
  { t:"التشديد على كلمة لتغيير المعنى", ar:"نفس الجملة، معنى مختلف حسب الكلمة المنبورة:<br><b>I</b> didn't say he stole it (قالها غيري) — I didn't say <b>HE</b> stole it (سرقها غيره) — I didn't say he stole <b>IT</b> (سرق شيئاً آخر).",
    ex:[["I didn't say he stole the money.","جرّب كل نبر"],["Are you coming tonight?","نعم/لا ↗"],["Where are you from?","wh ↘"],["You're coming tonight, aren't you?","تأكيد ↘"]] }
];

const TWISTERS = [
  ["Three free throws.","θ و r"],
  ["Thirty-three thousand people think that Thursday is their thirtieth birthday.","θ مكثف"],
  ["This and that, these and those.","ð"],
  ["Peter Piper picked a peck of pickled peppers.","P مع نفخة"],
  ["Betty bought a bit of better butter.","B و t"],
  ["Very well, very well, very very well.","v و w"],
  ["Vincent's van is very vintage.","v"],
  ["She sells seashells by the seashore.","s و ʃ"],
  ["Red lorry, yellow lorry.","r و l"],
  ["Six sick slick slim sycamore saplings.","s و تجمع السواكن"],
  ["A big black bug bit a big black bear.","b و æ و ʌ"],
  ["Sheep should sleep in a shed.","iː و ʃ"],
  ["Which wristwatches are Swiss wristwatches?","w و تجمع السواكن"],
  ["The thirty-three thieves thought that they thrilled the throne throughout Thursday.","θ و ð"]
];

const HARD_WORDS = ["thought","world","comfortable","pronunciation","vegetable","Wednesday","clothes","particularly","rural","squirrel","thoroughly","development","specific","entrepreneur","sixth","months","library","February","asked","jewelry"];

/* ---------- العرض ---------- */
function renderPron(tab, arg) {
  const tabs = [["chart", "🔊 أصوات الإنجليزية (44)"], ["dict", "📖 قاموس اللفظ"], ["rules", "📏 من الكتابة إلى اللفظ"], ["stress", "🎵 النبر والإيقاع"], ["twist", "👅 تمارين اللسان"]];
  let body = "";
  if (tab === "dict") body = `
    <div class="explain">اكتب <b>أي كلمة إنجليزية</b>: ستحصل على رموزها الصوتية (IPA)، صوت ناطق حقيقي بريطاني/أمريكي، تقسيم المقاطع مع النبر، تقريب بالحروف العربية، والمعنى — ثم تدرّب عليها بالميكروفون.</div>
    <form class="dictf" data-act="pr-dict"><input id="dictIn" dir="ltr" placeholder="e.g. comfortable" value="${esc(arg || "")}" autocomplete="off"><button class="btn primary">ابحث 🔍</button></form>
    <div class="chips">${HARD_WORDS.map(w => `<button class="chip" data-act="pr-word" data-w="${w}" dir="ltr">${w}</button>`).join("")}</div>
    <div id="dictOut"></div>`;
  else if (tab === "rules") body = PRON_RULES.map(r => `<div class="gcard"><h3>${esc(r.t)}</h3><div class="gexp">${r.ar}</div><div class="grid">${r.ex.map(e => item(e[0], "en", e[1], { cls: "sm" })).join("")}</div></div>`).join("");
  else if (tab === "stress") body = STRESS_RULES.map(r => `<div class="gcard"><h3>${esc(r.t)}</h3><div class="gexp">${r.ar}</div><div class="list">${r.ex.map(e => item(e[0], "en", e[1])).join("")}</div></div>`).join("");
  else if (tab === "twist") body = `<p class="muted">ابدأ ببطء 🐢، ثم زِد السرعة تدريجياً. الهدف: 90%+ بسرعة طبيعية. هذه التمارين تقوّي عضلات اللسان على الأصوات الصعبة.</p><div class="list">${TWISTERS.map(t => item(t[0], "en", t[1])).join("")}</div>`;
  else {
    const grp = (k, n) => `<h3 class="sub">${n}</h3><div class="phgrid">${PHONEMES.filter(p => p.k === k).map(p => `<button class="ph ${p.hard ? "hard" : ""}" data-act="pr-ph" data-s="${esc(p.s)}"><span class="sym" dir="ltr">/${esc(p.s)}/</span><span class="pex" dir="ltr">${esc(p.ex[0])}</span><span class="par">${esc(p.ar)}</span></button>`).join("")}</div>`;
    body = `<div class="explain">هذه <b>كل أصوات الإنجليزية الـ44</b> بالرموز الصوتية IPA (المستخدمة في كل القواميس). الأصوات <span class="hardtag">بالإطار البرتقالي</span> غير موجودة بالعربية أو يخلط بينها العرب — ركّز عليها. اضغط أي صوت لترى طريقة لفظه وتتدرب.</div>
      <div id="phDetail"></div>
      ${grp("v", "الحركات المفردة (12)")}${grp("d", "الحركات المزدوجة (8)")}${grp("c", "السواكن (24)")}`;
  }
  main().innerHTML = `
    <div class="lhead"><div><span class="flag big">🔤</span><h1>مختبر اللفظ <small>تعلّم كيف تُلفظ الإنجليزية بشكل صحيح</small></h1></div>
      <label class="vsel">الصوت: <select id="voiceSel" data-l="en"></select></label></div>
    <nav class="tabs">${tabs.map(([k, n]) => `<a href="#/pron/${k}" class="${k === tab || (tab !== "dict" && tab !== "rules" && tab !== "stress" && tab !== "twist" && k === "chart") ? "on" : ""}">${n}</a>`).join("")}</nav>
    <div class="tabbody">${body}</div>`;
  fillVoiceSelect();
  if (tab === "dict" && arg) dictLookup(arg);
}

function phDetail(sym) {
  const p = phon(sym); const box = $("#phDetail"); if (!box) return;
  box.innerHTML = `<div class="phd"><div class="phd-h"><span class="sym big" dir="ltr">/${esc(p.s)}/</span><div><b>تقريبه بالعربي: ${esc(p.ar)}</b>${p.hard ? ` <span class="hardtag">صعب على العرب</span>` : ""}<p>${esc(p.tip)}</p></div></div>
    <div class="grid">${p.ex.map(w => item(w, "en", "", { cls: "sm" })).join("")}</div></div>`;
  box.scrollIntoView({ behavior: "smooth", block: "start" });
  speak(p.ex[0], "en", 0.8);
}

async function dictLookup(word) {
  word = word.trim().toLowerCase(); const out = $("#dictOut"); if (!out || !word) return;
  out.innerHTML = `<p class="muted">⏳ جارِ البحث عن «${esc(word)}»...</p>`;
  let data = null;
  try { const r = await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(word)); if (r.ok) data = await r.json(); } catch (e) {}
  const practice = item(word, "en", "", {});
  if (!data || !data.length) {
    out.innerHTML = `<div class="warn">لم أجد الكلمة في القاموس (أو لا يوجد إنترنت). يمكنك مع ذلك سماعها والتدرب عليها:</div>${practice}`; return;
  }
  const phs = []; data.forEach(e => (e.phonetics || []).forEach(p => { if (p.text || p.audio) phs.push(p); }));
  const ipas = [...new Set(phs.map(p => p.text).filter(Boolean))];
  const audios = phs.filter(p => p.audio).map(p => ({ url: p.audio, tag: /-us\.mp3/.test(p.audio) ? "🇺🇸 أمريكي" : /-uk\.mp3/.test(p.audio) ? "🇬🇧 بريطاني" : /-au\.mp3/.test(p.audio) ? "🇦🇺 أسترالي" : "🔈 ناطق" }));
  const mainIpa = ipas[0] || "";
  const syl = mainIpa ? ipaTokens(mainIpa) : [];
  const meanings = data.flatMap(e => e.meanings || []).slice(0, 3);
  out.innerHTML = `<div class="dcard">
    <div class="dhead"><h2 dir="ltr">${esc(data[0].word)}</h2>${ipas.map(t => `<span class="ipa big" dir="ltr">${esc(t)}</span>`).join("")}</div>
    <div class="rbtns">${audios.map(a => `<button class="btn" data-act="pr-audio" data-src="${esc(a.url)}">▶ ${a.tag}</button>`).join("")}
      <button class="btn" data-act="pr-tts" data-w="${esc(word)}">🔊 صوت الجهاز</button><button class="btn" data-act="pr-tts" data-w="${esc(word)}" data-slow="1">🐢 ببطء</button></div>
    ${syl.length ? `<h4>المقاطع والأصوات <span class="muted">(المقطع المنبور مُعلَّم ★ — قله أعلى وأطول)</span></h4>
      <div class="syls" dir="ltr">${syl.map(x => `<div class="syl ${x.st === 2 ? "s2" : x.st === 1 ? "s1" : ""}">${x.st === 2 ? "<i>★</i>" : ""}${x.ph.map(s => { const p = phon(s); return `<button class="phc ${p.hard ? "hard" : ""}" data-act="pr-ph-go" data-s="${esc(s)}" title="${esc(p.tip)}">${esc(s)}<small>${esc(p.ar.split(" ")[0])}</small></button>`; }).join("")}</div>`).join("")}</div>
      <p class="approx">تقريب بالعربي: <span>${arabicApprox(syl)}</span> <small class="muted">(تقريبي — الاعتماد على الصوت)</small></p>
      ${syl.flatMap(x => x.ph).filter(s => phon(s).hard).length ? `<div class="pairwarn">⚠️ انتبه لهذه الأصوات الصعبة في الكلمة: ${[...new Set(syl.flatMap(x => x.ph).filter(s => phon(s).hard))].map(s => `<b dir="ltr">/${esc(s)}/</b> ${esc(phon(s).tip)}`).join("<br>")}</div>` : ""}` : ""}
    ${meanings.length ? `<h4>المعنى (بالإنجليزي)</h4><ul class="means" dir="ltr">${meanings.map(m => `<li><i>${esc(m.partOfSpeech)}</i> — ${esc(m.definitions[0].definition)}${m.definitions[0].example ? `<br><span class="muted">e.g. ${esc(m.definitions[0].example)}</span>` : ""}</li>`).join("")}</ul>` : ""}
    <h4>🎤 تدرّب الآن</h4>${practice}
  </div>`;
}

document.addEventListener("click", e => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act;
  if (act === "pr-ph") phDetail(a.dataset.s);
  else if (act === "pr-ph-go") { location.hash = "#/pron/chart"; setTimeout(() => phDetail(a.dataset.s), 50); }
  else if (act === "pr-word") { $("#dictIn").value = a.dataset.w; dictLookup(a.dataset.w); }
  else if (act === "pr-audio") { const au = new Audio(a.dataset.src); au.play().catch(() => {}); }
  else if (act === "pr-tts") speak(a.dataset.w, "en", a.dataset.slow ? 0.6 : undefined);
});
document.addEventListener("submit", e => {
  if (e.target.dataset.act === "pr-dict") { e.preventDefault(); dictLookup($("#dictIn").value); }
});
