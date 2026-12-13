/* ================= لُغتي — منطق التطبيق ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LC = { en: "en-US", de: "de-DE", tr: "tr-TR", fr: "fr-FR", ar: "ar-SA" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- التخزين والتقدم ---------- */
const KEY = "lughati-v1";
let P = { done: {}, scores: {}, plan: {}, xp: 0, streak: 0, last: "", rate: 0.95, voices: {}, quizBest: 0 };
try { Object.assign(P, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => localStorage.setItem(KEY, JSON.stringify(P));
const today = () => new Date().toLocaleDateString("en-CA");
function touchStreak() {
  const t = today(); if (P.last === t) return;
  const y = new Date(Date.now() - 864e5).toLocaleDateString("en-CA");
  P.streak = P.last === y ? P.streak + 1 : 1; P.last = t; save(); renderStats();
}

/* ---------- النطق (TTS) — محرك متين يعمل على الكمبيوتر والموبايل ---------- */
const TTS_OK = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
let VOICES = [];
const BAD_VOICES = new Set();
const loadVoices = () => { if (TTS_OK) { const v = speechSynthesis.getVoices(); if (v.length) VOICES = v; } };
if (TTS_OK) {
  loadVoices();
  if (speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", () => { loadVoices(); if (typeof fillVoiceSelect === "function") fillVoiceSelect(); });
  else speechSynthesis.onvoiceschanged = () => { loadVoices(); fillVoiceSelect(); };
  // بعض المتصفحات (Safari/أندرويد) تحمّل الأصوات متأخرة بدون حدث
  let tries = 0; const iv = setInterval(() => { loadVoices(); if (VOICES.length || ++tries > 20) { clearInterval(iv); if (typeof fillVoiceSelect === "function") fillVoiceSelect(); } }, 250);
}
const vlang = v => v.lang.replace("_", "-").toLowerCase();
const voicesFor = l => VOICES.filter(v => vlang(v).startsWith(LC[l].slice(0, 2)) && !BAD_VOICES.has(v.name));
function pickVoice(l) {
  const list = voicesFor(l); if (!list.length) return null;
  const saved = list.find(v => v.name === P.voices[l]); if (saved) return saved;
  const sc = v => (/natural|online|neural/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (vlang(v) === LC[l].toLowerCase() ? 1 : 0) + (v.localService ? 1 : 0);
  return list.slice().sort((a, b) => sc(b) - sc(a))[0];
}
function ttsToast(msg) {
  let t = document.getElementById("ttsToast");
  if (!t) { t = document.createElement("div"); t.id = "ttsToast"; t.className = "toast"; document.body.appendChild(t); t.addEventListener("click", () => t.classList.remove("show")); }
  t.innerHTML = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 12000);
}
function ttsHelp(l) {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua), android = /Android/.test(ua);
  const name = { en: "الإنجليزية", de: "الألمانية", tr: "التركية", fr: "الفرنسية", ar: "العربية" }[l] || "";
  ttsToast(`🔇 <b>تعذّر تشغيل الصوت ${name ? "باللغة " + name : ""}.</b><br>` + (ios
    ? "تأكد أن زر الصامت 🔕 على جانب الآيفون غير مفعّل، وارفع الصوت. ثم: الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← نزّل صوت اللغة."
    : android ? "ارفع صوت الوسائط 🔊. ثم: الإعدادات ← تحويل النص إلى كلام (Text-to-speech) ← اختر <b>Google</b> ← نزّل بيانات صوت اللغة. استخدم متصفح <b>Chrome</b>."
    : "ارفع صوت الجهاز 🔊 واستخدم <b>Chrome</b> أو <b>Edge</b>. إذا استمرت المشكلة: اختر صوتاً آخر من قائمة «الصوت» أعلى الصفحة، أو أعد تحميل الصفحة.") + "<br><small>اضغط لإغلاق الرسالة</small>");
}
// iOS/Safari: أول نطق يجب أن يبدأ من لمسة المستخدم — نفتح المحرك عند أول لمسة
let ttsUnlocked = false;
function ttsUnlock() {
  if (ttsUnlocked || !TTS_OK) return; ttsUnlocked = true;
  try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.rate = 2; speechSynthesis.speak(u); } catch (e) {}
}
document.addEventListener("touchend", ttsUnlock, { capture: true });
document.addEventListener("mousedown", ttsUnlock, { capture: true });

// نطق مقطع واحد مع محاولات بديلة: الصوت المختار ← بدون تحديد صوت ← صوت محلي
let speakSeq = 0;
function ttsChunk(text, l, rate, seq, opts = {}) {
  return new Promise(resolve => {
    if (!VOICES.length) loadVoices();
    const first = opts.voice !== undefined ? opts.voice : pickVoice(l);
    const local = voicesFor(l).find(v => v.localService && v !== first) || null;
    const attempts = [first, null, local].filter((v, i, a) => i === 0 || (v !== first && a.indexOf(v) === i));
    let k = 0;
    const tryOne = () => {
      if (seq !== speakSeq) return resolve(true);
      const voice = attempts[k];
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang.replace("_", "-") : LC[l];
      if (voice) { try { u.voice = voice; } catch (e) {} }
      u.rate = Math.min(2, Math.max(0.3, +rate || 1)); u.pitch = opts.pitch || 1; u.volume = 1;
      let started = false, finished = false;
      const done = ok => { if (finished) return; finished = true; clearTimeout(guard); clearTimeout(safety); resolve(ok); };
      const next = () => {
        if (finished) return; finished = true; clearTimeout(guard); clearTimeout(safety);
        if (voice) BAD_VOICES.add(voice.name);
        try { speechSynthesis.cancel(); } catch (e) {}
        if (++k < attempts.length && seq === speakSeq) setTimeout(tryOne, 80); else resolve(false);
      };
      u.onstart = () => { started = true; clearTimeout(guard); safety = setTimeout(() => done(true), 4000 + text.length * 140 / u.rate); };
      u.onend = () => done(true);
      u.onerror = e => { if (e.error === "interrupted" || e.error === "canceled") done(true); else if (!started) next(); else done(true); };
      // إذا لم يبدأ الصوت خلال مهلة → المحرك عالق أو الصوت لا يعمل → جرّب البديل
      let safety, guard = setTimeout(() => { if (!started && !speechSynthesis.speaking) next(); else if (!started) { guard = setTimeout(() => { if (!started) next(); }, 3000); } }, voice && !voice.localService ? 3500 : 1800);
      try { if (speechSynthesis.paused) speechSynthesis.resume(); speechSynthesis.speak(u); } catch (e) { next(); }
    };
    tryOne();
  });
}
// تقسيم النص الطويل لجمل (Chrome يقطع الصوت بعد ~15 ثانية)
function ttsSplit(text) {
  const parts = String(text).match(/[^.!?؟]+[.!?؟]*["')\]]*\s*/g) || [String(text)];
  const out = []; let cur = "";
  for (const p of parts) { if ((cur + p).length > 180 && cur) { out.push(cur.trim()); cur = p; } else cur += p; }
  if (cur.trim()) out.push(cur.trim());
  return out.length ? out : [String(text)];
}
// opts: {voice, pitch, keep:true (لا تقطع ما قبله)}
async function speak(text, l, rate, opts = {}) {
  if (!TTS_OK) { ttsHelp(l); return; }
  if (!text || !String(text).trim()) return;
  if (!opts.keep) { speakSeq++; if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); }
  const seq = speakSeq;
  for (const c of ttsSplit(text)) {
    if (seq !== speakSeq) return;
    const ok = await ttsChunk(c, l, rate ?? P.rate, seq, opts);
    if (!ok) { if (seq === speakSeq) ttsHelp(l); return; }
  }
}
function stopSpeak() { speakSeq++; if (TTS_OK) speechSynthesis.cancel(); }

/* ---------- التعرف على الكلام (STT) + تسجيل صوتك ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let activeRec = null, micStream = null;
async function getStream() {
  if (micStream) return micStream;
  try { micStream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { micStream = null; }
  return micStream;
}
function listen(l) {
  return new Promise(async (resolve, reject) => {
    if (!SR) return reject("unsupported");
    stopSpeak();
    const stream = await getStream();
    let recorder = null; const chunks = [];
    if (stream && window.MediaRecorder) {
      try { recorder = new MediaRecorder(stream); recorder.ondataavailable = e => chunks.push(e.data); recorder.start(); } catch (e) { recorder = null; }
    }
    const r = new SR();
    r.lang = LC[l]; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    let result = null, err = null;
    r.onresult = e => { result = [...e.results[0]].map(a => ({ t: a.transcript, c: a.confidence })); };
    r.onerror = e => { err = e.error; };
    r.onend = () => {
      activeRec = null;
      const finish = audio => result ? resolve({ alts: result, audio }) : reject(err || "no-speech");
      if (recorder && recorder.state !== "inactive") {
        recorder.onstop = () => finish(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })));
        recorder.stop();
      } else finish(null);
    };
    activeRec = r;
    try { r.start(); } catch (e) { reject("busy"); }
  });
}

/* ---------- التقييم ---------- */
const NUMS = {
  en: "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" "),
  de: "null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig".split(" "),
  fr: "zéro un deux trois quatre cinq six sept huit neuf dix onze douze".split(" "),
  tr: "sıfır bir iki üç dört beş altı yedi sekiz dokuz on".split(" ")
};
const EXTRA = { de: { 1: ["ein", "eine", "einen", "eins"], 8: ["acht"], 30: ["dreißig", "dreissig"], 40: ["vierzig"], 80: ["achtzig"], 800: ["achthundert"] }, en: { 30: ["thirty"], 50: ["fifty"] }, fr: { 1: ["un", "une"] } };
function tokens(s, l) {
  return s.toLowerCase().replace(/ß/g, "ss").replace(/[’`´]/g, "'").replace(/[^\p{L}\p{N}'\s-]/gu, " ").replace(/-/g, " ")
    .split(/\s+/).filter(Boolean).map(w => w.replace(/^'+|'+$/g, "")).filter(Boolean);
}
function eq(a, b, l) {
  if (a === b) return true;
  const num = (d, w) => /^\d+$/.test(d) && ((NUMS[l] || [])[+d] === w || ((EXTRA[l] || {})[+d] || []).map(x => x.replace(/ß/g, "ss")).includes(w));
  return num(a, b) || num(b, a);
}
function compare(target, heard, l) {
  const words = target.split(/\s+/).filter(Boolean);
  const map = []; const T = [];
  words.forEach((w, wi) => tokens(w, l).forEach(t => { T.push(t); map.push(wi); }));
  const H = tokens(heard, l); const n = T.length, m = H.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    dp[i][j] = eq(T[i], H[j], l) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(n).fill(false); let i = 0, j = 0;
  while (i < n && j < m) { if (eq(T[i], H[j], l)) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  const matched = ok.filter(Boolean).length;
  const extra = Math.max(0, m - matched);
  const score = n ? Math.max(0, Math.round(100 * matched / n - Math.min(15, extra * 5))) : 0;
  const wordOk = words.map((_, wi) => { const idx = map.map((x, k) => x === wi ? k : -1).filter(k => k >= 0); return idx.length === 0 || idx.every(k => ok[k]); });
  return { score, words, wordOk };
}
function evaluate(target, alts, l) {
  let best = null;
  alts.forEach((a, k) => { const r = compare(target, a.t, l); r.score = Math.max(0, r.score - k * 6); r.heard = a.t; if (!best || r.score > best.score) best = r; });
  best.top = alts[0].t; best.conf = alts[0].c;
  return best;
}
function feedback(s) {
  if (s >= 90) return ["great", "🔥 ممتاز! لفظك واضح ومفهوم"];
  if (s >= 75) return ["good", "👍 جيد جداً — ركّز على الكلمات الحمراء"];
  if (s >= 50) return ["mid", "💪 قريب! اسمع ببطء 🐢 ثم قلّد"];
  return ["low", "🔁 حاول مرة أخرى: اسمع، قلّد اللحن والإيقاع، ثم سجّل"];
}

/* ---------- عنصر التمرين ---------- */
function item(text, l, ar = "", opt = {}) {
  const best = P.scores[l + ":" + text];
  return `<div class="pi ${opt.cls || ""}" data-t="${esc(text)}" data-l="${l}" ${opt.alt ? `data-alt="${esc(opt.alt)}"` : ""}>
    <div class="pi-main">
      <div class="pi-text" dir="${l === "ar" ? "rtl" : "ltr"}">${opt.html || esc(text)}</div>
      ${ar ? `<div class="pi-ar">${esc(ar)}</div>` : ""}
    </div>
    <div class="pi-btns">
      <button class="ib" data-act="say" title="استمع">🔊</button>
      <button class="ib" data-act="slow" title="ببطء">🐢</button>
      ${l !== "ar" ? `<button class="ib mic" data-act="rec" title="قلها أنت">🎤</button>` : ""}
      ${best != null ? `<span class="best ${feedback(best)[0]}" title="أفضل نتيجة">${best}</span>` : ""}
    </div>
    <div class="pi-res"></div>
  </div>`;
}

async function doRecord(el) {
  const t = el.dataset.t, l = el.dataset.l, res = $(".pi-res", el), btn = $('[data-act="rec"]', el);
  if (activeRec) { activeRec.stop(); return null; }
  if (!SR) { res.innerHTML = `<div class="warn">التعرف على الصوت غير مدعوم في هذا المتصفح. افتح الموقع في <b>Google Chrome</b> أو <b>Microsoft Edge</b>.</div>`; return null; }
  btn && btn.classList.add("live"); el.classList.add("listening");
  res.innerHTML = `<div class="listen-msg"><span class="dot"></span> أنا أسمعك... تكلّم الآن</div>`;
  try {
    const out = await listen(l);
    const r = evaluate(t, out.alts, l);
    const [cls, msg] = feedback(r.score);
    let pairMsg = "";
    if (el.dataset.alt && tokens(r.top, l).join(" ") === tokens(el.dataset.alt, l).join(" "))
      pairMsg = `<div class="pairwarn">⚠️ سمعتك تقول «<b dir="ltr">${esc(el.dataset.alt)}</b>» بدل «<b dir="ltr">${esc(t)}</b>» — راجع الشرح فوق وانتبه للفرق.</div>`;
    const key = l + ":" + t;
    P.scores[key] = Math.max(P.scores[key] || 0, r.score);
    P.xp += Math.round(r.score / 10) + 1; save(); touchStreak(); renderStats();
    res.innerHTML = `<div class="result ${cls}">
      <div class="score">${r.score}<small>%</small></div>
      <div class="rbody">
        <div class="msg">${msg}</div>
        <div class="words" dir="ltr">${r.words.map((w, i) => `<span class="${r.wordOk[i] ? "ok" : "bad"}">${esc(w)}</span>`).join(" ")}</div>
        <div class="heard">سمعتُ: <span dir="ltr">«${esc(r.top)}»</span></div>
        ${pairMsg}
        <div class="rbtns">
          ${out.audio ? `<button class="sb" data-act="playme" data-src="${out.audio}">▶ صوتك</button>` : ""}
          <button class="sb" data-act="say">🔊 الناطق</button>
          <button class="sb" data-act="rec">🔁 مرة ثانية</button>
        </div>
      </div></div>`;
    const b = $(".best", el);
    if (b) { b.textContent = P.scores[key]; b.className = "best " + feedback(P.scores[key])[0]; }
    else $(".pi-btns", el).insertAdjacentHTML("beforeend", `<span class="best ${feedback(P.scores[key])[0]}">${P.scores[key]}</span>`);
    return r;
  } catch (e) {
    const m = { "not-allowed": "🎤 يجب السماح للموقع باستخدام الميكروفون (من أيقونة القفل بجانب العنوان).", "no-speech": "لم أسمع شيئاً. اضغط 🎤 وتكلم بوضوح قريباً من الميكروفون.", "network": "التعرف على الصوت يحتاج اتصال إنترنت.", "audio-capture": "لم أجد ميكروفون.", "unsupported": "المتصفح لا يدعم التعرف على الصوت — استخدم Chrome أو Edge." };
    res.innerHTML = `<div class="warn">${m[e] || "حدث خطأ: " + esc(e) + " — جرّب مرة ثانية."}</div>`;
    return null;
  } finally { btn && btn.classList.remove("live"); el.classList.remove("listening"); }
}

/* ---------- التنقل ---------- */
const main = () => $("#main");
const LANGS = ["en", "de", "tr", "fr"];
function route() {
  const parts = (location.hash.slice(2) || "").split("/").filter(Boolean);
  stopSpeak(); dialogRun = false;
  if (typeof ieltsCleanup === "function") { ieltsCleanup(); lPlaying = false; }
  if (typeof weekCleanup === "function") weekCleanup();
  $$(".nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + (parts[0] === "lang" ? "lang/" + parts[1] : parts[0] || "")));
  if (parts[0] === "lang" && DATA[parts[1]]) renderLang(parts[1], parts[2] || "sounds", parts[3]);
  else if (parts[0] === "ar") renderArabic(parts[1] || "lessons");
  else if (parts[0] === "free") renderFree();
  else if (parts[0] === "grammar") renderGrammar(parts[1]);
  else if (parts[0] === "week") renderWeek(parts[1]);
  else if (parts[0] === "pron") renderPron(parts[1] || "chart", decodeURIComponent(parts[2] || ""));
  else if (parts[0] === "ielts") renderIelts(parts[1] || "home", parts[2]);
  else renderHome();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

/* ---------- الإحصائيات ---------- */
function stats() {
  const vals = Object.values(P.scores);
  return { avg: vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0, n: vals.length, done: Object.keys(P.done).length };
}
function renderStats() {
  const s = stats(); const el = $("#stats"); if (!el) return;
  el.innerHTML = `<span title="أيام متتالية">🔥 ${P.streak}</span><span title="نقاط">⭐ ${P.xp}</span><span title="متوسط اللفظ">🎯 ${s.avg}%</span>`;
}

/* ---------- الرئيسية ---------- */
function taskHref(t) {
  if (t.type === "sound") return `#/lang/${t.lang}/sound/${t.id}`;
  if (t.type === "dialog") return `#/lang/${t.lang}/dialog/${t.id}`;
  if (t.type === "grammar") return `#/lang/${t.lang}/grammar`;
  if (t.type === "vocab") return `#/lang/${t.lang}/vocab`;
  if (t.type === "free") return "#/free";
  return "";
}
function renderHome() {
  const s = stats();
  const curDay = (PLAN.find(d => d.tasks.some((_, i) => !P.plan[d.day + "-" + i])) || PLAN[6]).day;
  main().innerHTML = `
  <section class="hero">
    <div>
      <h1>درّب لسانك، مش بس عقلك.</h1>
      <p>مدرّب لفظ ومحادثة مجاني بالكامل: تسمع الناطق، تقول الجملة، والموقع يقيّم لفظك كلمة بكلمة ويشرح لك القواعد بالعربي من خلال الكلام نفسه.</p>
      <div class="hero-cta"><a class="btn primary" href="${taskHref(PLAN[curDay - 1].tasks.find(t => t.type !== "note") || {})}">ابدأ اليوم ${curDay} ←</a><a class="btn" href="#/lang/de/sounds">🇩🇪 الألماني</a></div>
    </div>
    <div class="hero-stats">
      <div><b>${P.streak}</b><span>يوم متتالي 🔥</span></div>
      <div><b>${s.avg}%</b><span>متوسط لفظك 🎯</span></div>
      <div><b>${s.n}</b><span>جملة تدربت عليها</span></div>
      <div><b>${P.xp}</b><span>نقطة ⭐</span></div>
    </div>
  </section>
  <a class="bootcamp" href="#/week"><span>🚀</span><div><b>جديد: معسكر 7 أيام — لفظ ومحادثة مثل الناطقين</b><small>جدول يومي 100 دقيقة · الإيقاع · الوصل · gonna/wanna · الـ T الأمريكية · اللحن · عبارات الناطقين · تحدي كلام حر مسجّل مع قياس تقدمك</small></div><em>ابدأ ←</em></a>
  ${!SR ? `<div class="warn big">⚠️ متصفحك لا يدعم تقييم اللفظ بالميكروفون. افتح الموقع في <b>Google Chrome</b> أو <b>Microsoft Edge</b> للحصول على كل المزايا.</div>` : ""}
  <h2 class="sec">خطة 7 أيام لصقل لفظك الإنجليزي</h2>
  <p class="muted">كل يوم 30–45 دقيقة. القاعدة الذهبية: <b>اسمع ← قلّد ← سجّل ← قارن</b>. لا تنتقل لليوم التالي قبل أن تحصل على 80%+ في أغلب التمارين.</p>
  <div class="plan">${PLAN.map(d => {
    const doneN = d.tasks.filter((_, i) => P.plan[d.day + "-" + i]).length;
    return `<div class="day ${d.day === curDay ? "cur" : ""} ${doneN === d.tasks.length ? "complete" : ""}">
      <div class="day-h"><span class="dn">اليوم ${d.day}</span><span class="dp">${doneN}/${d.tasks.length}</span></div>
      <h3>${d.t}</h3>
      <ul>${d.tasks.map((t, i) => { const h = taskHref(t); return `<li><label><input type="checkbox" data-plan="${d.day}-${i}" ${P.plan[d.day + "-" + i] ? "checked" : ""}> <span>${t.t}</span></label>${h ? `<a href="${h}">ابدأ</a>` : ""}</li>`; }).join("")}</ul>
    </div>`; }).join("")}</div>
  <h2 class="sec">اللغات</h2>
  <div class="langs">
    ${LANGS.map(l => `<a class="lcard ${DATA[l].focus ? "focus" : ""}" href="#/lang/${l}/sounds">
      <span class="flag">${DATA[l].flag}</span><b>${DATA[l].name}</b><span>${DATA[l].ar}</span>
      <small>${DATA[l].sounds.length} درس لفظ · ${DATA[l].dialogs.length} محادثة · ${DATA[l].grammar.length} قاعدة</small>
      ${DATA[l].focus ? `<em>تركيز ⭐</em>` : ""}</a>`).join("")}
    <a class="lcard focus" href="#/grammar"><span class="flag">📘</span><b>دورة القواعد</b><span>شرح حقيقي بالعربي + تمارين مصححة</span><small>${GRAMMAR.length} درس · ${GRAMMAR.reduce((x, g) => x + g.quiz.length, 0)} تمرين · A1 → C1</small></a>
    <a class="lcard focus" href="#/pron"><span class="flag">🔤</span><b>مختبر اللفظ</b><span>كل أصوات الإنجليزية + قاموس لفظ</span><small>44 صوت · ${PRON_RULES.length} قاعدة · قاموس لأي كلمة</small></a>
    <a class="lcard focus" href="#/ielts"><span class="flag">🎓</span><b>IELTS</b><span>امتحانات تجريبية كاملة</span><small>برنامج 8 أسابيع · ${allSkills().length} درس مهارات · امتحانات 40 سؤال · ${SPEAK_CARDS.length} بطاقة · ${IELTS_WRITING.length + WRITE_BANK.length} موضوع كتابة</small></a>
    <a class="lcard" href="#/ar"><span class="flag">📖</span><b>العربية</b><span>الإعراب، الشدة، الهمزات</span><small>${ARABIC.lessons.length} درس · ${ARABIC.quiz.length} سؤال</small></a>
  </div>
  <div class="routine">
    <h3>🇩🇪 روتين الألماني اليومي (20 دقيقة)</h3>
    <ol>
      <li><a href="#/lang/de/sounds">درس لفظ واحد</a> — كرر الكلمات حتى 85%+</li>
      <li><a href="#/lang/de/dialogs">محادثة واحدة</a> — شغّلها بوضع التحدي 🙈</li>
      <li><a href="#/lang/de/grammar">قاعدة واحدة بالكلام</a> — قل كل الأمثلة</li>
      <li><a href="#/lang/de/articles">لعبة der/die/das</a> — 20 كلمة</li>
      <li><a href="#/lang/de/phrases">5 عبارات يومية</a> — احفظها واستعملها اليوم</li>
    </ol>
  </div>`;
}

/* ---------- صفحة اللغة ---------- */
let earState = null, dialogRun = false, dlgSwap = false, dlgHide = false, artState = null;
function fillVoiceSelect() {
  const sel = $("#voiceSel"); if (!sel) return; const l = sel.dataset.l;
  const list = voicesFor(l); const cur = pickVoice(l);
  sel.innerHTML = list.length ? list.map(v => `<option ${cur && v.name === cur.name ? "selected" : ""}>${esc(v.name)}</option>`).join("") : `<option>لا يوجد صوت لهذه اللغة على جهازك</option>`;
}
function renderLang(l, tab, id) {
  const L = DATA[l];
  const tabs = [["sounds", "🗣 اللفظ"], ["dialogs", "💬 المحادثات"], ["grammar", "📘 القواعد بالكلام"]];
  if (L.vocab) tabs.push(["vocab", "🔤 الكلمات"]);
  if (L.phrases) tabs.push(["phrases", "✨ عبارات يومية"]);
  if (l === "de") tabs.push(["articles", "🎯 der/die/das"]);
  if (!["sound", "dialog"].includes(tab) && !tabs.some(t => t[0] === tab)) tab = "sounds";
  const activeTab = tab === "sound" ? "sounds" : tab === "dialog" ? "dialogs" : tab;
  let body = "";
  if (tab === "sound") body = soundDetail(l, L.sounds.find(s => s.id === id));
  else if (tab === "dialog") body = dialogDetail(l, L.dialogs.find(d => d.id === id));
  else if (tab === "dialogs") body = dialogsView(l, L);
  else if (tab === "grammar") body = L.grammar.map(g => `<div class="gcard"><h3>${esc(g.t)}</h3><div class="gexp">${g.ar}</div><div class="list">${g.ex.map(e => item(e[0], l, e[1])).join("")}</div></div>`).join("");
  else if (tab === "vocab") body = vocabView(l, L);
  else if (tab === "phrases") body = `<p class="muted">قل كل عبارة حتى تحصل على 90%+. هذه العبارات تستعملها كل يوم.</p><div class="list">${L.phrases.map(p => item(p[0], l, p[1])).join("")}</div>`;
  else if (tab === "articles") body = `<div id="artGame" class="game"></div>`;
  else body = `<div class="cards">${L.sounds.map(s => { const all = soundItems(s).map(t => P.scores[l + ":" + t]).filter(x => x != null); return `<a class="card" href="#/lang/${l}/sound/${s.id}"><span class="ipa" dir="ltr">${esc(s.ipa)}</span><h3>${esc(s.t)}</h3><small>${soundItems(s).length} تمرين${all.length ? ` · 🎯 ${Math.round(all.reduce((a, b) => a + b, 0) / all.length)}%` : ""}</small>${P.done["sound:" + l + ":" + s.id] ? `<i class="chk">✓</i>` : ""}</a>`; }).join("")}</div>`;

  main().innerHTML = `
    <div class="lhead"><div><span class="flag big">${L.flag}</span><h1>${L.name} <small>${L.ar}</small></h1></div>
      <label class="vsel">الصوت: <select id="voiceSel" data-l="${l}"></select></label></div>
    <nav class="tabs">${tabs.map(([k, n]) => `<a href="#/lang/${l}/${k}" class="${k === activeTab ? "on" : ""}">${n}</a>`).join("")}</nav>
    <div class="tabbody">${body}</div>`;
  fillVoiceSelect();
  if (tab === "articles") artNext();
}
let dlgCat = "all";
function dialogCard(l, d) {
  const ys = d.lines.filter(x => x[0] === "Y").map(x => P.scores[l + ":" + x[1]]).filter(x => x != null);
  return `<a class="card" href="#/lang/${l}/dialog/${d.id}"><h3>${esc(d.t)}</h3><p>${esc(d.ar)}</p><small>${d.lines.length} جمل${ys.length ? ` · 🎯 ${Math.round(ys.reduce((a, b) => a + b, 0) / ys.length)}%` : ""}</small>${P.done["dialog:" + l + ":" + d.id] ? `<i class="chk">✓</i>` : ""}</a>`;
}
function dialogsView(l, L) {
  if (!L.cats) return `<div class="cards">${L.dialogs.map(d => dialogCard(l, d)).join("")}</div>`;
  const doneN = L.dialogs.filter(d => P.done["dialog:" + l + ":" + d.id]).length;
  const cats = L.cats.filter(([k]) => L.dialogs.some(d => d.c === k));
  const shown = dlgCat === "all" ? cats : cats.filter(([k]) => k === dlgCat);
  return `<div class="dlg-top"><p class="muted">${L.dialogs.length} محادثة تغطي كل مواقف الحياة · أنهيت ${doneN}</p>
      <button class="btn primary" data-act="dlg-random" data-l="${l}">🎲 محادثة عشوائية</button></div>
    <div class="chips"><button class="chip ${dlgCat === "all" ? "on" : ""}" data-act="dlg-cat" data-c="all">الكل</button>${cats.map(([k, n]) => `<button class="chip ${dlgCat === k ? "on" : ""}" data-act="dlg-cat" data-c="${k}">${n} <small>${L.dialogs.filter(d => d.c === k).length}</small></button>`).join("")}</div>
    ${shown.map(([k, n]) => `<h3 class="sub">${n}</h3><div class="cards">${L.dialogs.filter(d => d.c === k).map(d => dialogCard(l, d)).join("")}</div>`).join("")}`;
}
const soundItems = s => [...(s.pairs || []).flat(), ...(s.words || []), ...(s.s || [])];

function soundDetail(l, s) {
  if (!s) return "<p>الدرس غير موجود.</p>";
  const k = "sound:" + l + ":" + s.id;
  return `<a class="back" href="#/lang/${l}/sounds">→ كل دروس اللفظ</a>
  <div class="lesson-h"><h2>${esc(s.t)}</h2><span class="ipa" dir="ltr">${esc(s.ipa)}</span></div>
  <div class="explain">${s.ar}</div>
  ${s.pairs ? `<h3 class="sub">🎧 أولاً: درّب أذنك</h3>
    <div class="ear"><button class="btn primary" data-act="ear" data-l="${l}" data-s="${s.id}">ابدأ اختبار الأذن</button><div class="ear-q"></div></div>
    <h3 class="sub">🎯 الأزواج المتقاربة (Minimal Pairs)</h3>
    <p class="muted">قل كل كلمة. إذا لفظت الكلمة الأخرى سأكشف ذلك فوراً.</p>
    <div class="pairs">${s.pairs.map(([a, b]) => `<div class="pair">${item(a, l, "", { alt: b, cls: "sm" })}<span class="vs">≠</span>${item(b, l, "", { alt: a, cls: "sm" })}</div>`).join("")}</div>` : ""}
  ${s.words ? `<h3 class="sub">🔤 كلمات</h3><div class="grid">${s.words.map(w => item(w, l, "", { cls: "sm" })).join("")}</div>` : ""}
  ${s.s ? `<h3 class="sub">🗣 جمل (Shadowing)</h3><p class="muted">اسمع الجملة، ثم قلها فوراً بنفس السرعة واللحن.</p><div class="list">${s.s.map(t => item(t, l)).join("")}</div>` : ""}
  <div class="donebar"><button class="btn ${P.done[k] ? "ok" : "primary"}" data-act="done" data-k="${k}">${P.done[k] ? "✓ أنهيت هذا الدرس" : "✅ أنهيت الدرس"}</button></div>`;
}

function dialogDetail(l, d) {
  if (!d) return "<p>المحادثة غير موجودة.</p>";
  const k = "dialog:" + l + ":" + d.id;
  return `<a class="back" href="#/lang/${l}/dialogs">→ كل المحادثات</a>
  <div class="lesson-h"><h2>${esc(d.t)}</h2><span class="muted">${esc(d.ar)}</span></div>
  <div class="dctrl">
    <button class="btn primary" data-act="dlg-run">▶ ابدأ المحادثة</button>
    <button class="btn" data-act="dlg-stop">⏹ إيقاف</button>
    <label><input type="checkbox" data-act="dlg-swap" ${dlgSwap ? "checked" : ""}> 🔁 بدّل الأدوار</label>
    <label><input type="checkbox" data-act="dlg-hide" ${dlgHide ? "checked" : ""}> 🙈 وضع التحدي (أخفِ نصي)</label>
  </div>
  <p class="muted">الطرف الآخر يتكلم تلقائياً، وعند دورك قل جملتك والموقع يقيّمك ويكمل. 📘 = شرح القاعدة من خلال الجملة.</p>
  <div class="chat" data-l="${l}" data-d="${d.id}">${d.lines.map((x, i) => {
    const mine = (x[0] === "Y") !== dlgSwap;
    return `<div class="bub ${mine ? "me" : "them"} ${mine && dlgHide ? "hide" : ""}" data-i="${i}">
      <div class="who">${mine ? "أنت" : "الطرف الآخر"}</div>
      ${item(x[1], l, x[2])}
      ${x[3] ? `<div class="gnote">📘 ${esc(x[3])}</div>` : ""}
    </div>`; }).join("")}</div>
  <div class="donebar"><button class="btn ${P.done[k] ? "ok" : "primary"}" data-act="done" data-k="${k}">${P.done[k] ? "✓ أنهيت هذه المحادثة" : "✅ أنهيت المحادثة"}</button></div>`;
}
async function runDialog() {
  const chat = $(".chat"); if (!chat) return;
  dialogRun = true;
  const bubs = $$(".bub", chat);
  for (const b of bubs) {
    if (!dialogRun) break;
    bubs.forEach(x => x.classList.remove("active")); b.classList.add("active");
    b.scrollIntoView({ behavior: "smooth", block: "center" });
    const pi = $(".pi", b);
    if (b.classList.contains("them")) { await speak(pi.dataset.t, pi.dataset.l); await sleep(250); }
    else {
      await sleep(300); if (!dialogRun) break;
      const r = await doRecord(pi);
      b.classList.remove("hide");
      if (!r) { dialogRun = false; break; }
      await sleep(700);
    }
  }
  bubs.forEach(x => x.classList.remove("active")); dialogRun = false;
}

function vocabView(l, L) {
  const art = w => { const m = w.match(/^(der|die|das) /); return m ? m[1] : ""; };
  return `${l === "de" ? `<div class="legend"><span class="der">der = مذكر</span><span class="die">die = مؤنث</span><span class="das">das = محايد</span> — احفظ الاسم دائماً مع أداته ولونه.</div>` : `<p class="muted">كلمات يخطئ بلفظها أغلب العرب. قل كل كلمة حتى 90%+.</p>`}
    <div class="grid">${L.vocab.map(v => item(v[0], l, v[1], { cls: "sm " + art(v[0]) })).join("")}</div>`;
}

/* ---------- اختبار الأذن ---------- */
function earAsk(btn) {
  const s = DATA[btn.dataset.l].sounds.find(x => x.id === btn.dataset.s);
  const pair = s.pairs[Math.random() * s.pairs.length | 0]; const c = Math.random() * 2 | 0;
  earState = { l: btn.dataset.l, pair, c, box: $(".ear-q", btn.parentElement), n: (earState?.n || 0), ok: (earState?.ok || 0), s: s.id };
  earState.box.innerHTML = `<p>أي كلمة سمعت؟ <button class="sb" data-act="ear-replay">🔁 أعد</button> <span class="muted">(${earState.ok}/${earState.n})</span></p>
    <div class="earopts">${pair.map((w, i) => `<button class="btn" data-act="ear-ans" data-i="${i}" dir="ltr">${esc(w)}</button>`).join("")}</div>`;
  speak(pair[c], earState.l, 0.85);
}

/* ---------- لعبة der/die/das ---------- */
function artNext() {
  const box = $("#artGame"); if (!box) return;
  const list = DATA.de.vocab.filter(v => /^(der|die|das) /.test(v[0]));
  const v = list[Math.random() * list.length | 0]; const [a, ...rest] = v[0].split(" ");
  artState = { a, noun: rest.join(" "), full: v[0], ar: v[1], n: artState?.n || 0, ok: artState?.ok || 0 };
  box.innerHTML = `<div class="gscore">النتيجة: ${artState.ok}/${artState.n}</div>
    <div class="noun" dir="ltr">${esc(artState.noun)}</div><div class="muted">${esc(artState.ar)}</div>
    <div class="arts">${["der", "die", "das"].map(x => `<button class="btn ${x}" data-act="art-ans" data-a="${x}">${x}</button>`).join("")}</div>
    <div class="art-res"></div>`;
}

/* ---------- العربية ---------- */
let quiz = null;
function renderArabic(tab) {
  const body = tab === "quiz" ? `<div id="quiz" class="game"></div>` :
    ARABIC.lessons.map((ls, i) => `<details class="alesson" ${i === 0 ? "open" : ""}><summary>${esc(ls.t)}</summary><div class="abody">${ls.body}
      <h4>🔊 أمثلة مشكّلة — استمع للنطق الصحيح:</h4><div class="list">${ls.ex.map(e => item(e, "ar")).join("")}</div></div></details>`).join("");
  main().innerHTML = `<div class="lhead"><div><span class="flag big">📖</span><h1>قواعد اللغة العربية <small>الإعراب · الشدة · الإملاء</small></h1></div><label class="vsel">الصوت: <select id="voiceSel" data-l="ar"></select></label></div>
    <nav class="tabs"><a href="#/ar/lessons" class="${tab !== "quiz" ? "on" : ""}">📚 الدروس</a><a href="#/ar/quiz" class="${tab === "quiz" ? "on" : ""}">📝 اختبر نفسك (${ARABIC.quiz.length} سؤال)</a></nav>
    <div class="tabbody">${body}</div>`;
  fillVoiceSelect();
  if (tab === "quiz") { quiz = { q: shuffle(ARABIC.quiz), i: 0, ok: 0 }; quizShow(); }
}
function quizShow() {
  const box = $("#quiz"); if (!box) return;
  if (quiz.i >= quiz.q.length) {
    const pct = Math.round(100 * quiz.ok / quiz.q.length); P.quizBest = Math.max(P.quizBest || 0, pct); save();
    box.innerHTML = `<div class="qend"><div class="score big">${pct}%</div><p>${quiz.ok} من ${quiz.q.length} صحيحة · أفضل نتيجة: ${P.quizBest}%</p><button class="btn primary" data-act="quiz-restart">🔁 أعد الاختبار</button></div>`; return;
  }
  const q = quiz.q[quiz.i];
  box.innerHTML = `<div class="gscore">سؤال ${quiz.i + 1} من ${quiz.q.length} · صحيح: ${quiz.ok}</div><div class="qq">${esc(q.q)}</div>
    <div class="qopts">${q.o.map((o, i) => `<button class="btn" data-act="quiz-ans" data-i="${i}">${esc(o)}</button>`).join("")}</div><div class="qexp"></div>`;
}

/* ---------- تمرين حر ---------- */
function renderFree() {
  main().innerHTML = `<div class="lhead"><div><span class="flag big">🎙</span><h1>تمرين حر <small>اكتب أي جملة وتدرّب عليها</small></h1></div></div>
  <div class="free">
    <div class="frow"><select id="freeL">${LANGS.map(l => `<option value="${l}">${DATA[l].flag} ${DATA[l].name}</option>`).join("")}</select>
      <button class="btn" data-act="free-rand">🎲 جملة عشوائية</button></div>
    <textarea id="freeT" dir="ltr" placeholder="اكتب جملة أو الصق فقرة هنا...">The weather is really nice today, so I think I'll go for a walk.</textarea>
    <button class="btn primary" data-act="free-go">جهّز التمرين ↓</button>
    <div id="freeOut" class="list"></div>
    <p class="muted">💡 نصيحة: الصق فقرة من مقال أو فيلم — سيقسمها الموقع لجمل لتتدرب على كل واحدة.</p>
  </div>`;
  freeGo();
}
function freeGo() {
  const l = $("#freeL").value, txt = $("#freeT").value.trim();
  const sents = txt.match(/[^.!?؟]+[.!?؟]?/g) || [];
  $("#freeOut").innerHTML = sents.map(s => s.trim()).filter(Boolean).map(s => item(s, l)).join("");
}

/* ---------- الأحداث ---------- */
document.addEventListener("click", async e => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act; const pi = a.closest(".pi");
  if (a.tagName === "INPUT") return;
  if (act === "say" && pi) speak(pi.dataset.t, pi.dataset.l);
  else if (act === "slow" && pi) speak(pi.dataset.t, pi.dataset.l, 0.6);
  else if (act === "rec" && pi) doRecord(pi);
  else if (act === "playme") { new Audio(a.dataset.src).play(); }
  else if (act === "done") { const k = a.dataset.k; if (P.done[k]) delete P.done[k]; else { P.done[k] = today(); P.xp += 20; touchStreak(); } save(); renderStats(); route(); }
  else if (act === "ear") earAsk(a);
  else if (act === "ear-replay" && earState) speak(earState.pair[earState.c], earState.l, 0.85);
  else if (act === "ear-ans" && earState) {
    const ok = +a.dataset.i === earState.c; earState.n++; if (ok) earState.ok++;
    $$(".earopts button", earState.box).forEach((b, i) => { b.disabled = true; b.classList.add(i === earState.c ? "right" : "wrong"); });
    earState.box.insertAdjacentHTML("beforeend", `<p class="${ok ? "yes" : "no"}">${ok ? "✅ صح!" : "❌ لا، كانت «" + esc(earState.pair[earState.c]) + "»"} <button class="sb" data-act="ear" data-l="${earState.l}" data-s="${earState.s}">التالي ←</button></p>`);
  }
  else if (act === "dlg-cat") { dlgCat = a.dataset.c; route(); }
  else if (act === "dlg-random") { const ds = DATA[a.dataset.l].dialogs.filter(d => !P.done["dialog:" + a.dataset.l + ":" + d.id]); const pool = ds.length ? ds : DATA[a.dataset.l].dialogs; location.hash = `#/lang/${a.dataset.l}/dialog/${pool[Math.random() * pool.length | 0].id}`; }
  else if (act === "dlg-run") { if (!dialogRun) runDialog(); }
  else if (act === "dlg-stop") { dialogRun = false; stopSpeak(); if (activeRec) activeRec.abort(); }
  else if (act === "art-ans" && artState) {
    const ok = a.dataset.a === artState.a; artState.n++; if (ok) artState.ok++;
    if (ok) { P.xp += 1; save(); renderStats(); }
    $(".art-res").innerHTML = `<p class="${ok ? "yes" : "no"}">${ok ? "✅ صح!" : "❌ الصحيح:"} <b dir="ltr" class="${artState.a}">${esc(artState.full)}</b></p><button class="btn primary" data-act="art-next">التالي ←</button>`;
    $$(".arts button").forEach(b => b.disabled = true);
    speak(artState.full, "de");
  }
  else if (act === "art-next") artNext();
  else if (act === "quiz-ans" && quiz) {
    const q = quiz.q[quiz.i]; const ok = +a.dataset.i === q.a; if (ok) quiz.ok++;
    $$(".qopts button").forEach((b, i) => { b.disabled = true; if (i === q.a) b.classList.add("right"); else if (b === a) b.classList.add("wrong"); });
    $(".qexp").innerHTML = `<p class="${ok ? "yes" : "no"}">${ok ? "✅ صحيح!" : "❌ خطأ."} ${esc(q.e)}</p><button class="btn primary" data-act="quiz-next">التالي ←</button>`;
  }
  else if (act === "quiz-next") { quiz.i++; quizShow(); }
  else if (act === "quiz-restart") { quiz = { q: shuffle(ARABIC.quiz), i: 0, ok: 0 }; quizShow(); }
  else if (act === "free-go") freeGo();
  else if (act === "free-rand") {
    const L = DATA[$("#freeL").value];
    const pool = [...L.sounds.flatMap(s => s.s || []), ...L.dialogs.flatMap(d => d.lines.map(x => x[1])), ...L.grammar.flatMap(g => g.ex.map(x => x[0]))];
    $("#freeT").value = pool[Math.random() * pool.length | 0]; freeGo();
  }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.plan) { if (t.checked) { P.plan[t.dataset.plan] = 1; P.xp += 10; touchStreak(); } else delete P.plan[t.dataset.plan]; save(); renderHome(); renderStats(); }
  else if (t.id === "voiceSel") { P.voices[t.dataset.l] = t.value; save(); }
  else if (t.id === "rate") { P.rate = +t.value; save(); $("#rateV").textContent = P.rate.toFixed(2) + "×"; }
  else if (t.id === "freeL") { $("#freeT").dir = "ltr"; freeGo(); }
  else if (t.dataset.act === "dlg-swap") { dlgSwap = t.checked; route(); }
  else if (t.dataset.act === "dlg-hide") { dlgHide = t.checked; route(); }
});

/* ---------- بدء ---------- */
$("#rate").value = P.rate; $("#rateV").textContent = P.rate.toFixed(2) + "×";
renderStats(); route();
