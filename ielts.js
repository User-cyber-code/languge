/* =========================================================
   IELTS Trainer — محاكاة الامتحان + تحليل آلي تقريبي
   ========================================================= */
let IE = { timer: null, rec: null, sp: null };
function ieltsCleanup() {
  clearInterval(IE.timer); IE.timer = null;
  if (IE.rec) { try { IE.rec.abort(); } catch (e) {} IE.rec = null; }
}
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const r5 = x => Math.max(3, Math.min(9, Math.round(x * 2) / 2));
const bandFromPct = p => p >= .97 ? 9 : p >= .9 ? 8.5 : p >= .82 ? 8 : p >= .75 ? 7.5 : p >= .67 ? 7 : p >= .57 ? 6.5 : p >= .5 ? 6 : p >= .4 ? 5.5 : p >= .32 ? 5 : p >= .25 ? 4.5 : 4;

/* ---------- تسجيل طويل مستمر ---------- */
function longListen(onText) {
  const ctl = { finals: [], confs: [], interim: "", stopped: false, start: Date.now(), error: null };
  const r = new SR(); r.lang = "en-US"; r.continuous = true; r.interimResults = true;
  let recorder = null; const chunks = [];
  getStream().then(st => { if (st && window.MediaRecorder && !ctl.stopped) { try { recorder = new MediaRecorder(st); recorder.ondataavailable = e => chunks.push(e.data); recorder.start(); } catch (e) {} } });
  r.onresult = e => {
    ctl.interim = "";
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const res = e.results[i];
      if (res.isFinal) { ctl.finals.push(res[0].transcript.trim()); if (res[0].confidence > 0) ctl.confs.push(res[0].confidence); }
      else ctl.interim += res[0].transcript;
    }
    onText((ctl.finals.join(" ") + " " + ctl.interim).trim());
  };
  r.onerror = e => { if (e.error === "not-allowed" || e.error === "audio-capture") { ctl.error = e.error; ctl.stopped = true; } };
  let done;
  const finished = new Promise(res => done = res);
  r.onend = () => { if (!ctl.stopped) { try { r.start(); } catch (e) {} } else finish(); };
  let fin = false;
  function finish() {
    if (fin) return; fin = true;
    const pack = audio => done({ text: (ctl.finals.join(" ") + " " + ctl.interim).trim(), confs: ctl.confs, secs: (Date.now() - ctl.start) / 1000, audio, error: ctl.error });
    if (recorder && recorder.state !== "inactive") { recorder.onstop = () => pack(URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }))); recorder.stop(); } else pack(null);
  }
  ctl.stop = () => { ctl.stopped = true; try { r.stop(); } catch (e) {} setTimeout(finish, 2500); return finished; };
  ctl.abort = () => { ctl.stopped = true; try { r.abort(); } catch (e) {} if (recorder && recorder.state !== "inactive") recorder.stop(); };
  ctl.finished = finished;
  try { r.start(); } catch (e) {}
  return ctl;
}

/* ---------- التحليل ---------- */
function analyzeText(text) {
  const low = " " + text.toLowerCase().replace(/[’]/g, "'") + " ";
  const words = (text.toLowerCase().match(/[a-z']+/g) || []);
  const n = words.length;
  const uniq = new Set(words).size;
  const guiraud = n ? uniq / Math.sqrt(n) : 0;
  const fillers = (low.match(/\b(um+|uh+|er+m?|ah+|hmm+|you know|i mean|kind of|sort of)\b/g) || []).length;
  const linkers = IELTS_LINKERS.filter(l => new RegExp("\\b" + l.replace(/'/g, "'") + "\\b").test(low));
  const adv = [...new Set(words.filter(w => IELTS_ADV.includes(w)))];
  const G = [
    ["Conditionals (if/unless)", /\b(if|unless|provided that)\b/],
    ["Modals (would/could/might)", /\b(would|could|might|should)\b|'d\b/],
    ["Relative clauses (which/who)", /\b(which|who|whom|whose|that is why)\b/],
    ["Perfect tenses", /\b(have|has|had|'ve|'s)\s+(been|\w+ed|done|seen|gone|made|taken|had|got|known|written|become|grown|learnt|learned|met|lived|found|given|left|bought|thought)\b/],
    ["Passive voice", /\b(is|are|was|were|been|be|being)\s+(\w+ed|made|done|seen|known|given|taken|built|written|grown|taught|bought|held)\b/],
    ["Subordinate clauses (although/because)", /\b(although|though|whereas|while|because|since|so that|even if|as soon as)\b/],
    ["Comparatives / superlatives", /\b(more|less)\s+\w+\s+than\b|\b\w+er than\b|\bthe (most|least|best|worst)\b/],
    ["Gerunds & infinitives", /\b(enjoy|avoid|consider|stop|keep|finish)\s+\w+ing\b|\b(decided|wanted|hope|plan|managed|tend)\s+to\b/]
  ].filter(([, re]) => re.test(low)).map(([nm]) => nm);
  const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.split(/\s+/).length > 2);
  return { n, uniq, guiraud, fillers, linkers, adv, G, sentences, words };
}
function bandsSpeech(a, secs, confs, target) {
  const wpm = secs > 3 ? a.n / (secs / 60) : 0;
  const ratio = a.n / target;
  let len = ratio >= 1 ? 8.5 : ratio >= .8 ? 7.5 : ratio >= .6 ? 6.5 : ratio >= .4 ? 5.5 : 4.5;
  let pace = wpm >= 115 && wpm <= 175 ? 8.5 : (wpm >= 95 && wpm < 115) || (wpm > 175 && wpm <= 200) ? 7 : wpm >= 75 ? 6 : 5;
  const per100 = x => a.n ? x * 100 / a.n : 0;
  let fc = (len + pace) / 2 + (a.linkers.length >= 2 || per100(a.linkers.length) >= 3 ? .5 : a.linkers.length === 0 ? -.5 : 0) - (per100(a.fillers) > 5 ? 1 : per100(a.fillers) > 2 ? .5 : 0);
  let lr = (a.guiraud >= 7 ? 8.5 : a.guiraud >= 6 ? 7.5 : a.guiraud >= 5 ? 6.5 : a.guiraud >= 4 ? 5.5 : 4.5) + (per100(a.adv.length) >= 4 ? 1 : per100(a.adv.length) >= 2 ? .5 : a.adv.length === 0 ? -.5 : 0);
  let gra = [4.5, 5, 6, 6.5, 7, 7.5, 8, 8.5, 9][Math.min(8, a.G.length)];
  if (a.n < 15) { lr = Math.min(lr, 5); gra = Math.min(gra, 5); }
  const conf = confs.length ? confs.reduce((x, y) => x + y, 0) / confs.length : null;
  const pr = conf == null ? null : conf >= .93 ? 8.5 : conf >= .88 ? 7.5 : conf >= .8 ? 7 : conf >= .7 ? 6.5 : conf >= .6 ? 6 : 5;
  const crit = [r5(fc), r5(lr), r5(gra)]; if (pr != null) crit.push(r5(pr));
  return { wpm: Math.round(wpm), fc: r5(fc), lr: r5(lr), gra: r5(gra), pr: pr == null ? null : r5(pr), overall: r5(crit.reduce((x, y) => x + y, 0) / crit.length), conf };
}
const TIPS = {
  fc: "🗣 الطلاقة: أطِل إجاباتك (Part 1: 3 جمل، Part 3: 4-5 جمل) باستخدام: سبب + مثال + نتيجة. استعمل روابط مثل however, that's why, for instance. بدل umm قل: Let me think...",
  lr: "📚 المفردات: تجنب تكرار نفس الكلمات (good, nice, very). استعمل بدائل: rewarding, beneficial, incredibly, a huge difference. احفظ عبارات القسم «المفردات».",
  gra: "🧩 القواعد: أدخل في كل إجابة تركيباً معقداً: If I had..., which..., I've been..., Although... ونوّع الأزمنة حسب السؤال.",
  pr: "🔤 اللفظ: الموقع لم يفهم بعض كلماتك بوضوح. تدرّب في «مختبر اللفظ» على الأصوات الصعبة، وركّز على نبر الكلمات والوصل."
};

/* ---------- الصفحة الرئيسية لـ IELTS ---------- */
function renderIelts(tab, id) {
  ieltsCleanup();
  const tabs = [["home", "🏠 الدليل"], ["plan", "📅 البرنامج"], ["skills", "🧠 دروس المهارات"], ["full", "🏁 امتحانات كاملة"], ["speaking", "🗣 Speaking"], ["listening", "🎧 Listening"], ["reading", "📖 Reading"], ["writing", "✍️ Writing"], ["bank", "🎲 بنك الأسئلة"], ["vocab", "💎 المفردات"]];
  let body = "";
  if (tab === "speaking" && id) body = `<div id="spRun"></div>`;
  else if (tab === "skills") body = skillsView(id);
  else if (tab === "full") body = fullView(id);
  else if (tab === "bank") body = bankView();
  else if (tab === "plan") body = planView();
  else if (tab === "speaking") body = `<div class="explain">كل نموذج = امتحان محادثة كامل كما في الحقيقة (11–14 دقيقة): <b>Part 1</b> أسئلة عامة، <b>Part 2</b> بطاقة مع دقيقة تحضير ودقيقتين كلام، <b>Part 3</b> نقاش أعمق. الممتحن يسألك بصوته، أنت تجيب بالميكروفون، وبالنهاية تحصل على تقرير وتقدير للدرجة في المعايير الأربعة مع إجابات نموذجية Band 8.</div>
    <div class="cards">${IELTS_SPEAKING.map(t => { const h = (P.ielts || []).filter(x => x.id === t.id); return `<a class="card" href="#/ielts/speaking/${t.id}"><h3>${esc(t.t)}</h3><p dir="ltr">${esc(t.p2.card)}</p><small>${t.p1.map(x => x.topic).join(" · ")}${h.length ? ` · آخر درجة: <b>${h[h.length - 1].band}</b>` : ""}</small></a>`; }).join("")}</div>`;
  else if (tab === "listening") body = id ? listenView(IELTS_LISTENING.find(x => x.id === id)) : `<div class="explain">الامتحان الحقيقي فيه 4 أقسام و40 سؤال، والتسجيل يُسمع <b>مرة واحدة فقط</b>. اقرأ الأسئلة أولاً، توقّع نوع الإجابة (رقم؟ اسم؟)، وانتبه للتهجئة.</div><div class="cards">${IELTS_LISTENING.map(l => `<a class="card" href="#/ielts/listening/${l.id}"><h3>${esc(l.t)}</h3><p>${esc(l.ar)}</p><small>${l.qs.length} أسئلة</small></a>`).join("")}</div>`;
  else if (tab === "reading") body = id ? readView(IELTS_READING.find(x => x.id === id)) : `<div class="explain"><b>TRUE</b> = النص يقول نفس الشيء. <b>FALSE</b> = النص يقول العكس. <b>NOT GIVEN</b> = النص لا يذكر هذه المعلومة إطلاقاً. لا تستخدم معلوماتك الشخصية! الوقت: 20 دقيقة لكل نص.</div><div class="cards">${IELTS_READING.map(r => `<a class="card" href="#/ielts/reading/${r.id}"><h3 dir="ltr">${esc(r.t)}</h3><small>${r.qs.length} أسئلة · ${r.time} دقيقة</small></a>`).join("")}</div>`;
  else if (tab === "writing") body = id ? writeView(getW(id)) : `<div class="explain"><b>Task 1</b> (20 دقيقة، 150+ كلمة): وصف رسم بياني — أهم شيء فقرة Overview. <b>Task 2</b> (40 دقيقة، 250+ كلمة): مقال رأي — وله ضعف وزن Task 1. اكتب داخل الموقع مع المؤقت، ثم احصل على تحليل آلي وقارن مع مقال نموذجي Band 8+.</div><div class="cards">${IELTS_WRITING.map(w => `<a class="card" href="#/ielts/writing/${w.id}"><span class="ipa">Task ${w.task}</span><h3>${esc(w.kind)}</h3><p dir="ltr">${esc(w.prompt.slice(0, 110))}…</p><small>${w.min}+ كلمة · ${w.time} دقيقة${localStorage.getItem("ie-w-" + w.id) ? " · 📝 مسودة محفوظة" : ""}</small></a>`).join("")}</div>`;
  else if (tab === "vocab") body = IELTS_VOCAB.map(g => `<div class="gcard"><h3>${esc(g.t)}</h3><div class="list">${g.ex.map(e => item(e[0], "en", e[1])).join("")}</div></div>`).join("") + topicVocabHtml();
  else {
    const hist = (P.ielts || []).slice(-8).reverse();
    body = `
    <div class="cards">
      <a class="card hl" href="#/ielts/plan"><h3>📅 البرنامج الدراسي (8 أسابيع)</h3><p>خطة يومية خطوة بخطوة — ابدأ من هنا</p></a>
      <a class="card hl" href="#/ielts/skills"><h3>🧠 دروس المهارات</h3><p>استراتيجيات كل قسم وأنواع الأسئلة + تمارين</p></a>
      <a class="card hl" href="#/ielts/full"><h3>🏁 امتحانات كاملة 40 سؤال</h3><p>Listening و Reading بالشكل الحقيقي ودرجة رسمية تقريبية</p></a>
      <a class="card hl" href="#/grammar"><h3>📘 دورة القواعد</h3><p>${GRAMMAR.length} درس من A1 حتى Band 8 مع تمارين</p></a>
    </div>
    <div class="explain"><b>IELTS</b> امتحان إنجليزي معترف به للدراسة والعمل والهجرة. الدرجة من 1 إلى 9 (Band)، ومعظم الجامعات تطلب 6.5 والهجرة 6–7. فيه 4 أقسام: <b>Listening</b> (30 د)، <b>Reading</b> (60 د)، <b>Writing</b> (60 د)، <b>Speaking</b> (11–14 د مع ممتحن حقيقي).</div>
    <h3 class="sub">🎯 كيف تُقيَّم في Speaking و Writing؟ (كل معيار 25%)</h3>
    <div class="crit">${IELTS_CRITERIA.map(c => `<div class="gcard"><h3 dir="ltr">${c[0]}</h3><b>${c[1]}</b><p>${c[2]}</p></div>`).join("")}</div>
    <h3 class="sub">📅 خطة تدريب احترافية (4 أسابيع)</h3>
    <div class="routine"><ol>
      <li><b>كل يوم:</b> نموذج Speaking واحد كامل ← اقرأ التقرير ← أعد الأجوبة الضعيفة ← اسمع الإجابة النموذجية وقلّدها (Shadowing).</li>
      <li><b>يوم بعد يوم:</b> Listening أو Reading بالمؤقت، وراجع كل خطأ: لماذا أخطأت؟</li>
      <li><b>مرتين بالأسبوع:</b> مقال Writing Task 2 كامل في 40 دقيقة + Task 1 مرة.</li>
      <li><b>يومياً 10 دقائق:</b> «مختبر اللفظ» + 5 عبارات Band 7+ استعملها في إجاباتك.</li>
      <li><b>نهاية كل أسبوع:</b> امتحان Speaking كامل بدون النظر للنص (فعّل «إخفاء نص الأسئلة»).</li>
    </ol></div>
    ${hist.length ? `<h3 class="sub">📈 نتائجك الأخيرة في Speaking</h3><div class="hist">${hist.map(h => `<div><b>${h.band}</b><span>${esc(h.t)}</span><small>${h.d}</small></div>`).join("")}</div>` : ""}
    <div class="hero-cta" style="margin-top:18px"><a class="btn primary" href="#/ielts/speaking/${IELTS_SPEAKING[0].id}">🎤 ابدأ امتحان Speaking الآن</a><a class="btn" href="#/ielts/writing">✍️ Writing</a></div>
    <p class="muted">⚠️ الدرجات في هذا الموقع <b>تقديرات آلية تقريبية</b> لتوجيه تدريبك — ليست درجات رسمية. الممتحن الحقيقي يقيّم أشياء لا يستطيع البرنامج قياسها بدقة.</p>`;
  }
  main().innerHTML = `
    <div class="lhead"><div><span class="flag big">🎓</span><h1>IELTS <small>تدريب احترافي ونماذج امتحان مجانية</small></h1></div>
      <label class="vsel">صوت الممتحن: <select id="voiceSel" data-l="en"></select></label></div>
    <nav class="tabs">${tabs.map(([k, n]) => `<a href="#/ielts/${k}" class="${k === tab ? "on" : ""}">${n}</a>`).join("")}</nav>
    <div class="tabbody">${body}</div>`;
  fillVoiceSelect();
  if (tab === "speaking" && id) spStart(id);
  if (tab === "writing" && id) wrInit(id);
}

/* ================= SPEAKING RUNNER ================= */
function spStart(id) {
  const t = /^(random|card-|p1-)/.test(id) ? makeSpeakTest(id) : IELTS_SPEAKING.find(x => x.id === id); if (!t) return;
  const steps = [];
  t.p1.forEach(tp => tp.q.forEach(q => steps.push({ part: 1, topic: tp.topic, q: q[0], model: q[1], target: 35 })));
  if (t.p2) steps.push({ part: 2, q: t.p2.card, bullets: t.p2.bullets, model: t.p2.model, vocab: t.p2.vocab, target: 190 });
  t.p3.forEach(q => steps.push({ part: 3, q: q[0], model: q[1], target: 70 }));
  IE.sp = { t, steps, i: -1, ans: [] };
  const box = $("#spRun");
  box.innerHTML = `<a class="back" href="#/ielts/${/^(random|card-|p1-)/.test(id) ? "bank" : "speaking"}">→ رجوع</a>
    <div class="lesson-h"><h2>${esc(t.t)}</h2></div>
    <div class="explain">🎧 استعمل سماعات وميكروفون، واجلس في مكان هادئ. تكلم بشكل طبيعي كأنك أمام ممتحن حقيقي. <b>لا تحفظ إجابات</b> — الممتحن يلاحظ ذلك ويخفض الدرجة.</div>
    <label class="opt"><input type="checkbox" id="spHide" ${P.ieHide ? "checked" : ""}> 🙈 إخفاء نص الأسئلة (مثل الامتحان الحقيقي — تسمع فقط)</label>
    <div class="ie-steps">${steps.map((s, i) => `<span class="p${s.part}" data-i="${i}"></span>`).join("")}</div>
    <div id="spStage"><div class="examiner"><p>عندما تكون جاهزاً اضغط ابدأ. الممتحن سيبدأ بالتعريف ثم Part 1.</p><button class="btn primary" data-act="ie-begin">▶ ابدأ الامتحان</button></div></div>`;
}
async function spNext() {
  ieltsCleanup();
  const S = IE.sp; S.i++;
  $$(".ie-steps span").forEach((e, i) => { e.classList.toggle("done", i < S.i); e.classList.toggle("cur", i === S.i); });
  if (S.i >= S.steps.length) return spReport();
  const s = S.steps[S.i], stage = $("#spStage");
  const prev = S.steps[S.i - 1];
  const hide = P.ieHide;
  if (s.part === 2) {
    stage.innerHTML = `<div class="examiner"><div class="plabel">Part 2 — Long turn</div>
      <div class="cue" dir="ltr"><b>${esc(s.q)}</b><p>You should say:</p><ul>${s.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
      <p>لديك <b>دقيقة واحدة</b> للتحضير. اكتب كلمات مفتاحية فقط (ليس جملاً). ثم تتكلم <b>دقيقتين</b> (الهدف 1:45 على الأقل).</p>
      <textarea id="spNotes" dir="ltr" placeholder="Notes: keywords only..."></textarea>
      <div class="ie-ctrl"><span class="timer" id="spT">1:00</span><button class="btn" data-act="ie-skipprep">⏭ أنا جاهز، ابدأ الكلام</button></div>
      <div id="spAns"></div></div>`;
    await speak("Now, I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. You have one minute to prepare. " + s.q, "en");
    let left = 60; IE.timer = setInterval(() => { left--; const el = $("#spT"); if (el) el.textContent = fmt(left); if (left <= 0) { clearInterval(IE.timer); spP2Speak(); } }, 1000);
    return;
  }
  let intro = "";
  if (S.i === 0) intro = "Good morning. My name is Emma, and I'll be your examiner today. In this first part, I'd like to ask you some questions about yourself. Let's talk about " + s.topic.toLowerCase() + ". ";
  else if (s.part === 1 && prev && prev.topic !== s.topic) intro = "Now, let's move on to talk about " + s.topic.toLowerCase() + ". ";
  else if (s.part === 3 && prev.part === 2) intro = "Thank you. We've been talking about " + S.t.p2.card.replace(/^Describe /, "").replace(/\.$/, "") + ". I'd like to discuss some more general questions related to this. ";
  stage.innerHTML = `<div class="examiner"><div class="plabel">Part ${s.part}${s.topic ? " — " + esc(s.topic) : " — Discussion"}</div>
    <div class="q ${hide ? "hidden" : ""}" dir="ltr">🧑‍🏫 ${esc(s.q)}</div>
    <div class="ie-ctrl"><button class="btn" data-act="ie-repeat">🔊 أعد السؤال</button><button class="btn primary" data-act="ie-answer">🎤 أجب الآن</button><button class="btn" data-act="ie-skip">⏭ تخطَّ</button><span class="muted">${s.part === 1 ? "الهدف: 20–30 ثانية، 2–3 جمل" : "الهدف: 40–60 ثانية، رأي + سبب + مثال"}</span></div>
    <div id="spAns"></div></div>`;
  await speak(intro + s.q, "en");
}
function spRecord(maxSecs) {
  if (!SR) { $("#spAns").innerHTML = `<div class="warn">استخدم Chrome أو Edge لتسجيل الإجابات.</div>`; return; }
  ieltsCleanup(); speechSynthesis.cancel();
  const ans = $("#spAns");
  ans.innerHTML = `<div class="live"><div class="ie-ctrl"><span class="dot"></span><span class="timer" id="spT">0:00</span><button class="btn primary" data-act="ie-stop">⏹ أنهيت إجابتي</button></div><div class="ltext" dir="ltr" id="spLive">…</div></div>`;
  $$("[data-act=ie-answer],[data-act=ie-skipprep]").forEach(b => b.disabled = true);
  IE.rec = longListen(t => { const el = $("#spLive"); if (el) el.textContent = t; });
  const st = Date.now();
  IE.timer = setInterval(() => { const s = (Date.now() - st) / 1000; const el = $("#spT"); if (el) el.textContent = fmt(s); if (maxSecs && s >= maxSecs) spStop(); }, 250);
}
function spP2Speak() {
  ieltsCleanup();
  speak("All right? Remember, you have one to two minutes for this. Please start speaking now.", "en").then(() => spRecord(120));
}
async function spStop() {
  clearInterval(IE.timer); IE.timer = null;
  const rec = IE.rec; if (!rec) return; IE.rec = null;
  const ans = $("#spAns"); ans.innerHTML = `<p class="muted">⏳ جارِ التحليل...</p>`;
  const out = await rec.stop();
  const S = IE.sp, s = S.steps[S.i];
  if (out.error === "not-allowed") { ans.innerHTML = `<div class="warn">🎤 اسمح للموقع باستخدام الميكروفون ثم أعد المحاولة.</div><button class="btn" data-act="ie-answer">🎤 حاول مرة أخرى</button>`; return; }
  const a = analyzeText(out.text), b = bandsSpeech(a, out.secs, out.confs, s.target);
  S.ans[S.i] = { s, text: out.text, secs: out.secs, audio: out.audio, a, b };
  ans.innerHTML = answerCard(S.ans[S.i], true);
}
function answerCard(r, withNext) {
  const { s, a, b } = r;
  return `<div class="anscard">
    <div class="ltext" dir="ltr">${r.text ? esc(r.text) : "<i>لم يُسجَّل كلام</i>"}</div>
    <div class="metrics">
      <span>⏱ ${fmt(r.secs)}</span><span>📝 ${a.n} كلمة</span><span>⚡ ${b.wpm} كلمة/دقيقة</span>
      <span>🔗 روابط: ${a.linkers.length ? a.linkers.map(esc).join(", ") : "لا يوجد"}</span>
      <span>💎 مفردات متقدمة: ${a.adv.length ? a.adv.map(esc).join(", ") : "لا يوجد"}</span>
      <span>🧩 تراكيب: ${a.G.length ? a.G.map(esc).join(" · ") : "بسيطة فقط"}</span>
      ${a.fillers ? `<span>⚠️ حشو (um/uh/you know): ${a.fillers}</span>` : ""}
    </div>
    <div class="minibands"><span>FC ${b.fc}</span><span>LR ${b.lr}</span><span>GRA ${b.gra}</span>${b.pr != null ? `<span>P ${b.pr}</span>` : ""}<b>≈ ${b.overall}</b></div>
    ${a.n < s.target * .6 ? `<div class="pairwarn">💡 إجابتك قصيرة. ${s.part === 2 ? "في Part 2 يجب أن تتكلم حتى يوقفك الممتحن (دقيقتين)." : "أضف سبباً ومثالاً من حياتك."}</div>` : ""}
    <div class="rbtns">${r.audio ? `<button class="sb" data-act="playme" data-src="${r.audio}">▶ اسمع إجابتك</button>` : ""}</div>
    ${s.model ? "" : `<div class="gnote">💡 سؤال من البنك بدون إجابة نموذجية: قيّم نفسك — ${s.part === 1 ? "هل أجبت بـ <b>A-R-E</b> (جواب + سبب + مثال)؟" : s.part === 2 ? "هل غطيت كل النقاط وأضفت قصة ومشاعر؟" : "هل استعملت <b>O-R-E-O</b> (رأي + سبب + مثال + نتيجة/رأي آخر)؟"}</div>`}
    <details class="model" ${s.model ? "" : "hidden"}><summary>📝 إجابة نموذجية Band 8 (اسمعها وقلّدها)</summary>${s.model ? item(s.model, "en", "") : ""}${s.vocab ? `<div class="list">${s.vocab.map(v => item(v[0], "en", v[1], { cls: "sm" })).join("")}</div>` : ""}</details>
    ${withNext ? `<div class="ie-ctrl"><button class="btn" data-act="ie-retry">🔁 أعد الإجابة</button><button class="btn primary" data-act="ie-next">التالي ←</button></div>` : ""}
  </div>`;
}
function spReport() {
  const S = IE.sp; const res = S.ans.filter(Boolean);
  const stage = $("#spStage");
  if (!res.length) { stage.innerHTML = `<div class="examiner"><p>لم تُسجّل أي إجابة.</p><button class="btn primary" data-act="ie-restart">🔁 أعد الامتحان</button></div>`; return; }
  const w = r => r.s.part === 2 ? 3 : 1;
  const avg = k => { const xs = res.filter(r => r.b[k] != null); if (!xs.length) return null; return r5(xs.reduce((x, r) => x + r.b[k] * w(r), 0) / xs.reduce((x, r) => x + w(r), 0)); };
  const B = { fc: avg("fc"), lr: avg("lr"), gra: avg("gra"), pr: avg("pr") };
  const vals = Object.values(B).filter(x => x != null);
  const overall = r5(vals.reduce((x, y) => x + y, 0) / vals.length);
  P.ielts = P.ielts || []; P.ielts.push({ id: S.t.id, t: S.t.t, band: overall, d: today() }); P.xp += 50; save(); touchStreak(); renderStats();
  const allLinks = [...new Set(res.flatMap(r => r.a.linkers))], allAdv = [...new Set(res.flatMap(r => r.a.adv))];
  const totalWords = res.reduce((x, r) => x + r.a.n, 0);
  const names = { fc: ["Fluency & Coherence", "الطلاقة والترابط"], lr: ["Lexical Resource", "المفردات"], gra: ["Grammar", "القواعد"], pr: ["Pronunciation", "اللفظ"] };
  stage.innerHTML = `<div class="report">
    <div class="rhead"><div class="score big">${overall}</div><div><h2>تقدير درجتك في Speaking</h2><p class="muted">تقدير آلي تقريبي من ${res.length} إجابة و${totalWords} كلمة — ليس درجة رسمية.</p></div></div>
    <div class="bands">${Object.entries(B).filter(([, v]) => v != null).map(([k, v]) => `<div class="band"><div class="bl"><b dir="ltr">${names[k][0]}</b><span>${names[k][1]}</span></div><div class="bar"><i style="width:${(v / 9) * 100}%"></i></div><b class="bv">${v}</b></div>`).join("")}</div>
    <h3 class="sub">🎯 ركّز على هذا للتحسين</h3>
    <div class="list">${Object.entries(B).filter(([, v]) => v != null && v < 7.5).map(([k]) => `<div class="gnote">${TIPS[k]}</div>`).join("") || `<div class="gnote">🔥 أداء ممتاز! حافظ على التنوع وجرّب نموذجاً آخر بدون النظر للأسئلة.</div>`}</div>
    <div class="metrics"><span>🔗 روابط استخدمتها: ${allLinks.length ? allLinks.join(", ") : "لا شيء"}</span><span>💎 مفردات متقدمة: ${allAdv.length ? allAdv.join(", ") : "لا شيء"}</span></div>
    <h3 class="sub">📋 كل إجاباتك</h3>
    ${res.map(r => `<details class="rans"><summary><span class="ipa">Part ${r.s.part}</span> <span dir="ltr">${esc(r.s.q)}</span> <b>≈ ${r.b.overall}</b></summary>${answerCard(r, false)}</details>`).join("")}
    <div class="ie-ctrl"><a class="btn primary" href="#/ielts/speaking">نموذج آخر ←</a><button class="btn" data-act="ie-restart">🔁 أعد نفس الامتحان</button></div>
  </div>`;
}

/* ================= LISTENING ================= */
function qHtml(q, i) {
  if (q.type === "gap") return `<div class="qitem" data-i="${i}"><span class="qn">${i + 1}</span><span dir="ltr">${esc(q.q).replace("______", `<input class="gap" dir="ltr" autocomplete="off">`)}</span><span class="qres"></span></div>`;
  const opts = q.type === "tfng" ? ["TRUE", "FALSE", "NOT GIVEN"] : q.o;
  return `<div class="qitem" data-i="${i}"><span class="qn">${i + 1}</span><div dir="ltr"><div>${esc(q.q)}</div><div class="opts">${opts.map((o, k) => `<label><input type="radio" name="q${i}" value="${q.type === "tfng" ? o : k}"> ${esc(o)}</label>`).join("")}</div></div><span class="qres"></span></div>`;
}
function checkQs(qs, scope) {
  let ok = 0;
  qs.forEach((q, i) => {
    const el = $(`.qitem[data-i="${i}"]`, scope); let right = false, correct;
    if (q.type === "gap") { const v = $(".gap", el).value.trim().toLowerCase().replace(/\s+/g, " "); right = q.a.includes(v); correct = q.a[0]; }
    else { const c = $("input:checked", el); const v = c ? c.value : null; correct = q.type === "tfng" ? q.a : q.o[q.a]; right = q.type === "tfng" ? v === q.a : +v === q.a; }
    if (right) ok++;
    el.classList.toggle("right", right); el.classList.toggle("wrong", !right);
    $(".qres", el).innerHTML = right ? "✅" : `❌ <b dir="ltr">${esc(correct)}</b>`;
  });
  return ok;
}
function listenView(L) {
  if (!L) return "";
  return `<a class="back" href="#/ielts/listening">→ كل أقسام Listening</a><div class="lesson-h"><h2>${esc(L.t)}</h2></div>
    <div class="explain">📌 اقرأ الأسئلة أولاً (30 ثانية)، ثم اضغط تشغيل. في الامتحان الحقيقي تسمع <b>مرة واحدة</b>. اكتب كلمة واحدة أو رقماً في الفراغات.</div>
    <div class="ie-ctrl"><button class="btn primary" data-act="ie-lplay" data-id="${L.id}">▶ تشغيل التسجيل</button><button class="btn" data-act="ie-lstop">⏹ إيقاف</button><label class="opt"><input type="checkbox" id="lReplay"> السماح بالإعادة (وضع التدريب)</label><span class="muted" id="lStat"></span></div>
    <div class="qs" id="lQs">${L.qs.map(qHtml).join("")}</div>
    <div class="ie-ctrl"><button class="btn primary" data-act="ie-lcheck" data-id="${L.id}">✔ صحّح إجاباتي</button></div>
    <div id="lRes"></div>`;
}
let lPlaying = false, lPlayed = {};
async function lPlay(L) {
  if (lPlaying) return;
  if (lPlayed[L.id] && !$("#lReplay").checked) { $("#lStat").textContent = "في وضع الامتحان يُسمع التسجيل مرة واحدة فقط. فعّل «السماح بالإعادة» للتدريب."; return; }
  lPlaying = true; lPlayed[L.id] = true;
  const vs = voicesFor("en"); const vA = pickVoice("en"); const vB = vs.find(v => v !== vA && v.lang.replace("_", "-").toLowerCase().startsWith("en-gb")) || vs.find(v => v !== vA) || vA;
  for (let i = 0; i < L.script.length && lPlaying; i++) {
    const [who, text] = L.script[i]; $("#lStat").textContent = `🔊 ${i + 1}/${L.script.length}`;
    await new Promise(res => { const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; const v = who === "A" ? vA : vB; if (v) u.voice = v; if (v === vA && who === "B") u.pitch = 1.35; u.rate = .95; u.onend = u.onerror = res; speechSynthesis.speak(u); setTimeout(res, 2000 + text.length * 120); });
    await sleep(350);
  }
  lPlaying = false; $("#lStat").textContent = "✅ انتهى التسجيل";
}

/* ================= READING ================= */
function readView(R) {
  if (!R) return "";
  setTimeout(() => { let left = R.time * 60; IE.timer = setInterval(() => { left--; const el = $("#rT"); if (!el) return clearInterval(IE.timer); el.textContent = fmt(Math.max(0, left)); if (left === 300) el.classList.add("warnt"); if (left <= 0) { clearInterval(IE.timer); el.textContent = "انتهى الوقت!"; } }, 1000); }, 0);
  return `<a class="back" href="#/ielts/reading">→ كل النصوص</a>
    <div class="ie-ctrl"><h2 dir="ltr" style="margin:0">${esc(R.t)}</h2><span class="timer" id="rT">${R.time}:00</span></div>
    <div class="rd"><div class="passage" dir="ltr">${R.text.map((p, i) => `<p><b>${String.fromCharCode(65 + i)}</b> ${esc(p)}</p>`).join("")}</div>
    <div><div class="qs" id="rQs">${R.qs.map(qHtml).join("")}</div><div class="ie-ctrl"><button class="btn primary" data-act="ie-rcheck" data-id="${R.id}">✔ صحّح</button></div><div id="rRes"></div></div></div>`;
}

/* ================= WRITING ================= */
function chartSvg(c) {
  const W = 560, H = 280, pad = 40, max = 100, gw = (W - pad * 2) / c.labels.length, bw = gw / (c.series.length + 1);
  const cols = ["#5aa9ff", "#ffb648"];
  let s = `<svg viewBox="0 0 ${W} ${H + 40}" class="chart" dir="ltr">`;
  for (let y = 0; y <= 100; y += 25) { const yy = H - (y / max) * (H - 20); s += `<line x1="${pad}" x2="${W - pad}" y1="${yy}" y2="${yy}" stroke="#2a3550"/><text x="${pad - 6}" y="${yy + 4}" text-anchor="end" fill="#93a0bb" font-size="11">${y}%</text>`; }
  c.labels.forEach((l, i) => {
    c.series.forEach(([, d], k) => { const h = (d[i] / max) * (H - 20); const x = pad + i * gw + bw * (k + .5); s += `<rect x="${x}" y="${H - h}" width="${bw - 4}" height="${h}" fill="${cols[k]}" rx="3"/><text x="${x + (bw - 4) / 2}" y="${H - h - 4}" text-anchor="middle" fill="#e8ecf5" font-size="11">${d[i]}</text>`; });
    s += `<text x="${pad + i * gw + gw / 2}" y="${H + 16}" text-anchor="middle" fill="#e8ecf5" font-size="12">${l}</text>`;
  });
  s += c.series.map(([n], k) => `<rect x="${W / 2 - 70 + k * 80}" y="${H + 26}" width="12" height="12" fill="${cols[k]}"/><text x="${W / 2 - 54 + k * 80}" y="${H + 36}" fill="#e8ecf5" font-size="12">${n}</text>`).join("");
  return s + "</svg>";
}
function writeView(Wt) {
  if (!Wt) return "";
  return `<a class="back" href="#/ielts/${String(Wt.id).startsWith("wb-") ? "bank" : "writing"}">→ كل المواضيع</a>
    <div class="lesson-h"><span class="ipa">Task ${Wt.task} · ${esc(Wt.kind)}</span></div>
    <div class="cue" dir="ltr"><b>${esc(Wt.prompt)}</b><p>Write at least ${Wt.min} words.</p></div>
    ${Wt.chart ? chartSvg(Wt.chart) : ""}${Wt.line ? lineSvg(Wt.line) : ""}${Wt.process ? processHtml(Wt.process) : ""}${Wt.table ? tableHtml(Wt.table) : ""}
    <details class="model"><summary>🧭 خطة الكتابة المقترحة</summary><div class="gexp">${Wt.plan}</div></details>
    <div class="ie-ctrl"><button class="btn" data-act="ie-wtimer" data-m="${Wt.time}">⏱ ابدأ المؤقت (${Wt.time} دقيقة)</button><span class="timer" id="wT">${Wt.time}:00</span><span class="muted" id="wCount">0 كلمة</span></div>
    <textarea class="essay" id="wText" dir="ltr" placeholder="Start writing your answer here..."></textarea>
    <div class="ie-ctrl"><button class="btn primary" data-act="ie-wcheck" data-id="${Wt.id}">🔍 حلّل كتابتي</button></div>
    <div id="wRes"></div>
    <details class="model" ${Wt.model ? "" : "hidden"}><summary>📝 الإجابة النموذجية (Band 8+)</summary><div class="essaymodel" dir="ltr">${Wt.model.split("\n\n").map(p => `<p>${esc(p)}</p>`).join("")}</div><button class="sb" data-act="ie-wlisten" data-id="${Wt.id}">🔊 استمع للمقال</button></details>`;
}
function wrInit(id) {
  const ta = $("#wText"); if (!ta) return;
  ta.value = localStorage.getItem("ie-w-" + id) || "";
  const upd = () => { const n = (ta.value.match(/[A-Za-z0-9'’-]+/g) || []).length; const Wt = getW(id); const c = $("#wCount"); c.textContent = `${n} كلمة`; c.className = n >= Wt.min ? "yes" : "muted"; localStorage.setItem("ie-w-" + id, ta.value); };
  ta.addEventListener("input", upd); upd();
}
function wrCheck(Wt) {
  const text = $("#wText").value.trim(); const box = $("#wRes");
  if (text.split(/\s+/).length < 30) { box.innerHTML = `<div class="warn">اكتب على الأقل بضع فقرات ثم حلّل.</div>`; return; }
  const a = analyzeText(text);
  const paras = text.split(/\n\s*\n|\n/).map(p => p.trim()).filter(p => p.split(/\s+/).length > 5).length;
  const avgSent = a.sentences.length ? Math.round(a.n / a.sentences.length) : a.n;
  const low = text.toLowerCase();
  const hasConc = /\b(in conclusion|to sum up|to conclude|in summary|overall)\b/.test(low);
  const hasOverview = /\b(overall|in general|it is clear that|generally)\b/.test(low);
  const stop = new Set("the a an and or but of to in on at for with is are was were be been it this that these those as by from i you he she they we my your their our its not no so do does did have has had will would can could should may might there than then which who what when where how also very more most".split(" "));
  const freq = {}; a.words.forEach(w => { if (!stop.has(w) && w.length > 3) freq[w] = (freq[w] || 0) + 1; });
  const reps = Object.entries(freq).filter(([, c]) => c >= 4).sort((x, y) => y[1] - x[1]).slice(0, 6);
  let tr = a.n >= Wt.min ? 7 : a.n >= Wt.min * .8 ? 6 : 5;
  if (Wt.task === 2) { tr += hasConc ? .5 : -.5; tr += paras >= 4 ? .5 : -.5; } else { tr += hasOverview ? .5 : -1; }
  let cc = (a.linkers.length >= 8 ? 8 : a.linkers.length >= 6 ? 7 : a.linkers.length >= 4 ? 6.5 : a.linkers.length >= 2 ? 6 : 5) - (paras < 3 ? 1 : 0);
  let lr = (a.guiraud >= 9 ? 8 : a.guiraud >= 8 ? 7.5 : a.guiraud >= 7 ? 7 : a.guiraud >= 6 ? 6 : 5) + (a.adv.length >= 8 ? .5 : a.adv.length < 3 ? -.5 : 0) - (reps.length >= 3 ? .5 : 0);
  let gra = [5, 5.5, 6, 6.5, 7, 7.5, 8, 8, 8.5][Math.min(8, a.G.length)] - (avgSent < 10 ? .5 : 0);
  const B = [["Task Achievement/Response", "تحقيق المهمة", r5(tr)], ["Coherence & Cohesion", "الترابط", r5(cc)], ["Lexical Resource", "المفردات", r5(lr)], ["Grammar", "القواعد", r5(gra)]];
  const ov = r5(B.reduce((x, b) => x + b[2], 0) / 4);
  const checks = [
    [a.n >= Wt.min, `عدد الكلمات ${a.n} / ${Wt.min}+`],
    [Wt.task === 2 ? paras >= 4 : paras >= 3, `عدد الفقرات: ${paras} ${Wt.task === 2 ? "(المثالي 4–5)" : "(المثالي 3–4)"}`],
    Wt.task === 2 ? [hasConc, "خاتمة واضحة (In conclusion...)"] : [hasOverview, "فقرة Overview (Overall, ...) — الأهم في Task 1!"],
    [a.linkers.length >= 5, `أدوات الربط المستخدمة: ${a.linkers.length} (${a.linkers.join(", ") || "—"})`],
    [avgSent >= 12 && avgSent <= 28, `متوسط طول الجملة: ${avgSent} كلمة (المثالي 15–25)`],
    [a.G.length >= 4, `تنوع التراكيب: ${a.G.join(" · ") || "—"}`],
    [reps.length < 3, reps.length ? `كلمات مكررة كثيراً: ${reps.map(([w, c]) => `${w}×${c}`).join(", ")} — استعمل مرادفات` : "لا يوجد تكرار مزعج"],
    [a.adv.length >= 5, `مفردات أكاديمية: ${a.adv.join(", ") || "—"}`]
  ];
  box.innerHTML = `<div class="report"><div class="rhead"><div class="score big">${ov}</div><div><h2>تقدير درجة الكتابة</h2><p class="muted">تقدير آلي تقريبي — لا يفحص الأخطاء الإملائية والنحوية بدقة. قارن بنفسك مع المقال النموذجي.</p></div></div>
    <div class="bands">${B.map(b => `<div class="band"><div class="bl"><b dir="ltr">${b[0]}</b><span>${b[1]}</span></div><div class="bar"><i style="width:${b[2] / 9 * 100}%"></i></div><b class="bv">${b[2]}</b></div>`).join("")}</div>
    <h3 class="sub">✅ قائمة الفحص</h3><ul class="checks">${checks.map(([ok, t]) => `<li class="${ok ? "yes" : "no"}">${ok ? "✔" : "✖"} ${esc(t)}</li>`).join("")}</ul></div>`;
}

/* ================= الأحداث ================= */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act; if (!act.startsWith("ie-")) return;
  if (act === "ie-begin") spNext();
  else if (act === "ie-next" || act === "ie-skip") spNext();
  else if (act === "ie-repeat") { const s = IE.sp.steps[IE.sp.i]; speak(s.q, "en"); }
  else if (act === "ie-answer") spRecord(IE.sp.steps[IE.sp.i].part === 2 ? 120 : 0);
  else if (act === "ie-skipprep") { clearInterval(IE.timer); spP2Speak(); }
  else if (act === "ie-stop") spStop();
  else if (act === "ie-retry") { IE.sp.i--; spNext(); }
  else if (act === "ie-restart") spStart(IE.sp.t.id);
  else if (act === "ie-lplay") lPlay(IELTS_LISTENING.find(x => x.id === a.dataset.id));
  else if (act === "ie-lstop") { lPlaying = false; speechSynthesis.cancel(); }
  else if (act === "ie-lcheck") {
    const L = IELTS_LISTENING.find(x => x.id === a.dataset.id); const ok = checkQs(L.qs, $("#lQs"));
    $("#lRes").innerHTML = `<div class="report"><div class="rhead"><div class="score big">${ok}/${L.qs.length}</div><div><h2>Band تقريبي: ${bandFromPct(ok / L.qs.length)}</h2><p class="muted">راجع كل خطأ: هل فاتتك الكلمة؟ أم أخطأت التهجئة؟</p></div></div>
      <details class="model"><summary>📜 نص التسجيل (Transcript)</summary><div dir="ltr" class="essaymodel">${L.script.map(([w, t]) => `<p><b>${w === "A" ? "Speaker 1" : "Speaker 2"}:</b> ${esc(t)}</p>`).join("")}</div></details></div>`;
  }
  else if (act === "ie-rcheck") {
    const R = IELTS_READING.find(x => x.id === a.dataset.id); const ok = checkQs(R.qs, $("#rQs")); clearInterval(IE.timer);
    $("#rRes").innerHTML = `<div class="report"><div class="rhead"><div class="score big">${ok}/${R.qs.length}</div><div><h2>Band تقريبي: ${bandFromPct(ok / R.qs.length)}</h2><p class="muted">في NOT GIVEN: اسأل نفسك «هل النص يذكر هذه المعلومة أصلاً؟»</p></div></div></div>`;
  }
  else if (act === "ie-wtimer") {
    clearInterval(IE.timer); let left = +a.dataset.m * 60; a.disabled = true;
    IE.timer = setInterval(() => { left--; const el = $("#wT"); if (!el) return clearInterval(IE.timer); el.textContent = fmt(Math.max(0, left)); if (left === 300) el.classList.add("warnt"); if (left <= 0) { clearInterval(IE.timer); el.textContent = "انتهى الوقت!"; } }, 1000);
    $("#wText").focus();
  }
  else if (act === "ie-wcheck") wrCheck(getW(a.dataset.id));
  else if (act === "ie-wlisten") speak(getW(a.dataset.id).model, "en");
});
document.addEventListener("change", e => { if (e.target.id === "spHide") { P.ieHide = e.target.checked; save(); $$(".examiner .q").forEach(q => q.classList.toggle("hidden", P.ieHide)); } });
