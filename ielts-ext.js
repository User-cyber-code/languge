/* =========================================================
   IELTS — واجهات: دروس المهارات، الامتحانات الكاملة، بنك الأسئلة، البرنامج الدراسي
   ========================================================= */
const SKILL_SECS = [["listening", "🎧 Listening"], ["reading", "📖 Reading"], ["writing", "✍️ Writing"], ["speaking", "🗣 Speaking"]];
const allSkills = () => SKILL_SECS.flatMap(([k]) => IELTS_SKILLS[k].map(s => ({ ...s, sec: k })));

function skillsView(id) {
  if (id) {
    const s = allSkills().find(x => x.id === id); if (!s) return "";
    const list = allSkills(), i = list.indexOf(s), nx = list[i + 1];
    const sc = (P.quiz || {})["sk:" + s.id];
    return `<a class="back" href="#/ielts/skills">→ كل دروس المهارات</a>
      <div class="lesson-h"><span class="ipa">${SKILL_SECS.find(x => x[0] === s.sec)[1]}</span><h2>${esc(s.t)}</h2></div>
      <div class="explain gbody">${s.body}</div>
      ${s.drill && s.drill.length ? `<h3 class="sub">🏋️ تدريب ${s.drill.some(q => q.say) ? "(اضغط 🔊 لتسمع ثم أجب)" : ""}</h3>${quizHtml("sk:" + s.id, s.drill)}` : ""}
      ${s.ex ? `<h3 class="sub">🗣 قل هذه الجمل حتى تصبح طبيعية</h3><div class="list">${s.ex.map(e => item(e[0], "en", e[1])).join("")}</div>
        <div class="hero-cta"><a class="btn primary" href="#/ielts/bank">🎲 طبّق الآن في بنك الأسئلة</a></div>` : ""}
      ${s.sec === "reading" ? `<div class="hero-cta"><a class="btn" href="#/ielts/full/reading">🏁 جرّب Reading كامل (40 سؤال)</a></div>` : ""}
      ${s.sec === "listening" ? `<div class="hero-cta"><a class="btn" href="#/ielts/full/listening">🏁 جرّب Listening كامل (40 سؤال)</a></div>` : ""}
      ${sc != null ? `<p class="muted">أفضل نتيجة لك: ${sc}%</p>` : ""}
      ${nx ? `<div class="ie-ctrl lnav"><a class="btn primary" href="#/ielts/skills/${nx.id}">الدرس التالي: ${esc(nx.t)} ←</a></div>` : ""}`;
  }
  return `<div class="explain">هنا <b>التدريب الحقيقي</b>: كيف يفكر الممتحن، ما هي الفخاخ، وكيف تجيب عن كل نوع سؤال — مع تمارين مصححة بعد كل درس. ادرس الدرس ← حل التدريب ← طبّق في امتحان.</div>
    ${SKILL_SECS.map(([k, n]) => `<h3 class="sub">${n}</h3><div class="cards">${IELTS_SKILLS[k].map(s => { const sc = (P.quiz || {})["sk:" + s.id]; return `<a class="card" href="#/ielts/skills/${s.id}"><h3>${esc(s.t)}</h3><small>${s.drill && s.drill.length ? s.drill.length + " تمرين" : s.ex ? s.ex.length + " جمل للنطق" : "استراتيجية"}${sc != null ? ` · ${sc}%` : ""}</small>${sc >= 80 ? `<i class="chk">✓</i>` : ""}</a>`; }).join("")}</div>`).join("")}`;
}

/* ---------- الامتحانات الكاملة ---------- */
function fullView(kind) {
  if (kind === "listening") return fullListening();
  if (kind === "reading") return fullReading();
  const best = k => (P.quiz || {})[k];
  return `<div class="explain">هذه امتحانات <b>بنفس شكل وطول الامتحان الحقيقي</b>: 40 سؤالاً، أنواع الأسئلة الرسمية (Form, Map labelling, Matching, MCQ, Note completion, TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN, Matching headings, Sentence completion)، والدرجة تُحسب من <b>جدول التحويل الرسمي التقريبي</b> (مثلاً 30/40 = Band 7).</div>
    <div class="cards">
      <a class="card" href="#/ielts/full/listening"><span class="ipa">30 دقيقة</span><h3>🎧 Full Listening Test</h3><p>4 أقسام · 40 سؤال · خريطة · مطابقة · محاضرة عن آثار الفرات (ماري ودورا أوروبوس)</p>${best("full:L") != null ? `<small>آخر نتيجة: ${best("full:L")}</small>` : ""}</a>
      <a class="card" href="#/ielts/full/reading"><span class="ipa">60 دقيقة</span><h3>📖 Full Academic Reading</h3><p>3 نصوص · 40 سؤال · النخيل · العادات · المدن والسعادة</p>${best("full:R") != null ? `<small>آخر نتيجة: ${best("full:R")}</small>` : ""}</a>
      <a class="card" href="#/ielts/speaking/random"><span class="ipa">11–14 دقيقة</span><h3>🗣 Speaking عشوائي</h3><p>امتحان جديد في كل مرة من بنك الأسئلة</p></a>
      <a class="card" href="#/ielts/bank"><span class="ipa">60 دقيقة</span><h3>✍️ Writing من البنك</h3><p>20 موضوع Task 2 + 8 مهام Task 1</p></a>
    </div>
    <h3 class="sub">📊 جدول تحويل الدرجات (Listening / Academic Reading)</h3>
    <div class="bandtbl" dir="ltr"><table><tr><th>Band</th>${[9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5].map(b => `<th>${b}</th>`).join("")}</tr>
      <tr><td>Listening</td>${[9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5].map(b => { const i = L_BAND.findIndex(x => x[1] === b); return `<td>${L_BAND[i][0]}${i > 0 ? "–" + (L_BAND[i - 1][0] - 1) : "–40"}</td>`; }).join("")}</tr>
      <tr><td>Reading</td>${[9, 8.5, 8, 7.5, 7, 6.5, 6, 5.5, 5].map(b => { const i = R_BAND.findIndex(x => x[1] === b); return `<td>${R_BAND[i][0]}${i > 0 ? "–" + (R_BAND[i - 1][0] - 1) : "–40"}</td>`; }).join("")}</tr></table></div>`;
}
function fullListening() {
  const T = FULL_LISTENING; let off = 0;
  return `<a class="back" href="#/ielts/full">→ الامتحانات الكاملة</a><div class="lesson-h"><h2>${esc(T.t)}</h2><span class="muted">40 سؤال · 4 أقسام</span></div>
    <div class="explain">📌 مثل الامتحان الحقيقي: اقرأ أسئلة القسم (30 ثانية) ← شغّل التسجيل ← أجب أثناء السماع. التسجيل يُسمع <b>مرة واحدة</b>. في النهاية اضغط «سلّم الامتحان» لترى درجتك والـ Transcript.</div>
    <div class="ie-ctrl"><label class="opt"><input type="checkbox" id="lReplay"> السماح بالإعادة (وضع التدريب)</label><span class="muted" id="lStat"></span></div>
    ${T.parts.map((p, pi) => { const h = `<section class="fpart"><h3 class="sub">${esc(p.t)}</h3><div class="inst" dir="ltr">${p.inst}</div>
      <div class="ie-ctrl"><button class="btn primary" data-act="ie-fplay" data-p="${pi}">▶ تشغيل القسم ${p.n}</button><button class="btn" data-act="ie-lstop">⏹ إيقاف</button></div>
      ${p.map ? MAP_SVG : ""}${p.box ? `<div class="inst box" dir="ltr">${p.box}</div>` : ""}
      <div class="noctl">${quizHtml("fl:" + pi, p.qs, off)}</div>
      <details class="model trans" hidden><summary>📜 Transcript — القسم ${p.n}</summary><div dir="ltr" class="essaymodel">${p.script.map(([w, t]) => `<p><b>${w === "A" ? "Speaker 1" : "Speaker 2"}:</b> ${esc(t)}</p>`).join("")}</div></details></section>`; off += p.qs.length; return h; }).join("")}
    <div class="ie-ctrl"><button class="btn primary big" data-act="ie-ffinish" data-k="L">🏁 سلّم الامتحان واحسب الدرجة</button></div><div id="fRes"></div>`;
}
function fullReading() {
  const T = FULL_READING; let off = 0;
  setTimeout(() => { let left = T.time * 60; IE.timer = setInterval(() => { left--; const el = $("#rT"); if (!el) return clearInterval(IE.timer); el.textContent = fmt(Math.max(0, left)); if (left === 600) el.classList.add("warnt"); if (left <= 0) { clearInterval(IE.timer); el.textContent = "انتهى الوقت!"; } }, 1000); }, 0);
  return `<a class="back" href="#/ielts/full">→ الامتحانات الكاملة</a>
    <div class="ie-ctrl sticky"><h2 dir="ltr" style="margin:0">${esc(T.t)}</h2><span class="timer" id="rT">${T.time}:00</span><span class="muted">17 د ← 18 د ← 25 د</span></div>
    ${T.passages.map((p, pi) => { const h = `<section class="fpart"><h3 class="sub" dir="ltr">${esc(p.t)}</h3><div class="inst" dir="ltr">${esc(p.inst)}</div>
      <div class="rd"><div class="passage" dir="ltr">${p.text.map(t => `<p>${esc(t)}</p>`).join("")}</div>
      <div>${p.headings ? `<div class="inst box" dir="ltr"><b>List of Headings</b><br>${p.headings.map(esc).join("<br>")}</div>` : ""}
      ${pi === 0 ? `<div class="inst" dir="ltr">Q1–6: TRUE / FALSE / NOT GIVEN. Q7–10: complete the sentences (ONE WORD ONLY / number). Q11–13: answer the questions.</div>` : pi === 1 ? `<div class="inst" dir="ltr">Q14–19: choose the correct heading. Q20–22: choose A–D. Q23–26: complete each sentence with the correct ending.</div>` : `<div class="inst" dir="ltr">Q27–31: YES / NO / NOT GIVEN (the writer's views). Q32–35: match each statement with the correct person. Q36–40: choose A–D.</div>`}
      <div class="noctl">${quizHtml("fr:" + pi, p.qs, off)}</div></div></div></section>`; off += p.qs.length; return h; }).join("")}
    <div class="ie-ctrl"><button class="btn primary big" data-act="ie-ffinish" data-k="R">🏁 سلّم الامتحان واحسب الدرجة</button></div><div id="fRes"></div>`;
}
function fullFinish(k) {
  const boxes = $$(".noctl .quiz"); let ok = 0, n = 0;
  boxes.forEach(b => { ok += quizCheck(b); n += QUIZZES[b.dataset.key].length; });
  clearInterval(IE.timer);
  const band = rawToBand(ok, k === "L" ? L_BAND : R_BAND);
  P.quiz = P.quiz || {}; P.quiz["full:" + k] = `${ok}/40 = Band ${band}`; P.xp += ok * 2; save(); renderStats();
  $$(".trans").forEach(d => d.hidden = false);
  const wrong = n - ok;
  $("#fRes").innerHTML = `<div class="report"><div class="rhead"><div class="score big">${band}</div><div><h2>${ok}/${n} إجابة صحيحة</h2><p class="muted">Band محسوب من جدول التحويل الرسمي التقريبي.</p></div></div>
    <h3 class="sub">🔍 حلّل أخطاءك (${wrong})</h3><div class="list">${k === "L" ? `<div class="gnote">لكل خطأ اسأل: هل فاتتني الكلمة؟ هل وقعت في <b>فخ تغيير الرأي</b>؟ هل أخطأت <b>التهجئة</b> أو الجمع (s)؟ افتح الـ Transcript تحت كل قسم وابحث عن الجملة التي فيها الجواب.</div><a class="btn" href="#/ielts/skills/ls2">درس الفخاخ</a> <a class="btn" href="#/ielts/skills/ls1">درس التهجئة والأرقام</a>` : `<div class="gnote">لكل خطأ ارجع للنص وابحث عن <b>الجملة الدليل</b>. أخطاء NOT GIVEN تعني أنك استعملت معلوماتك الخاصة؛ أخطاء المطابقة تعني أنك اعتمدت على الكلمات المتطابقة بدل المعنى.</div><a class="btn" href="#/ielts/skills/rs2">درس TRUE/FALSE/NOT GIVEN</a> <a class="btn" href="#/ielts/skills/rs3">درس Matching Headings</a>`}</div></div>`;
  $("#fRes").scrollIntoView({ behavior: "smooth" });
}

/* ---------- بنك الأسئلة ---------- */
const pickN = (arr, n) => shuffle(arr).slice(0, n);
function makeSpeakTest(id) {
  const p1 = (ts, n) => ts.map(([topic, qs]) => ({ topic, q: pickN(qs, n).map(q => [q, ""]) }));
  if (id.startsWith("p1-")) { const tp = SPEAK_P1[+id.slice(3)]; return { id, t: "Part 1 — " + tp[0], p1: p1([tp], 4), p2: null, p3: [] }; }
  const c = id.startsWith("card-") ? SPEAK_CARDS[+id.slice(5)] : pickN(SPEAK_CARDS, 1)[0];
  return { id, t: id === "random" ? "Random Speaking Test" : "Cue card: " + c.card, p1: p1(pickN(SPEAK_P1, 2), 3), p2: { card: c.card, bullets: c.b, model: "", vocab: null }, p3: c.p3.map(q => [q, ""]) };
}
const WB_PLANS = {
  "Opinion": "<b>مقدمة</b>: أعد صياغة السؤال + رأيك بوضوح ← <b>جسم 1</b>: السبب الأول (PEEL) ← <b>جسم 2</b>: السبب الثاني (PEEL) ← <b>خاتمة</b>: أعد رأيك بكلمات أخرى.",
  "Discussion": "<b>مقدمة</b>: اذكر الرأيين + رأيك ← <b>جسم 1</b>: الرأي الأول وأسبابه ← <b>جسم 2</b>: الرأي الثاني وأسبابه (ويمكن أن يكون رأيك) ← <b>خاتمة</b>: رأيك بوضوح.",
  "Problem/Solution": "<b>مقدمة</b>: أعد الصياغة + اذكر أنك ستناقش الأسباب والحلول ← <b>جسم 1</b>: سببان مع شرح ← <b>جسم 2</b>: حلان مرتبطان بالأسباب ← <b>خاتمة</b>.",
  "Adv/Dis": "<b>مقدمة</b>: أعد الصياغة + حكمك (المزايا أكبر/أصغر) ← <b>جسم 1</b>: المزايا ← <b>جسم 2</b>: العيوب ← <b>خاتمة</b>: أكد حكمك.",
  "Two-part": "<b>مقدمة</b>: أعد الصياغة + أجب السؤالين باختصار ← <b>جسم 1</b>: السؤال الأول ← <b>جسم 2</b>: السؤال الثاني ← <b>خاتمة</b>."
};
function getW(id) {
  if (String(id).startsWith("wb-")) { const [topic, type, prompt] = WRITE_BANK[+id.slice(3)]; return { id, task: 2, kind: `Task 2 — ${type} (${topic})`, min: 250, time: 40, prompt, plan: WB_PLANS[type], model: "" }; }
  return IELTS_WRITING.find(x => x.id === id);
}
function bankView() {
  return `<div class="explain">بنك أسئلة كبير حتى لا تحفظ الإجابات: <b>${SPEAK_P1.length} موضوع Part 1</b>، <b>${SPEAK_CARDS.length} بطاقة Part 2</b> مع أسئلة Part 3، و<b>${WRITE_BANK.length} موضوع Writing Task 2</b>. كل ضغطة = امتحان جديد.</div>
    <div class="hero-cta"><a class="btn primary big" href="#/ielts/speaking/random">🎲 امتحان Speaking عشوائي كامل</a></div>
    <h3 class="sub">🗣 Part 2 + Part 3 — اختر بطاقة</h3>
    <div class="cards">${SPEAK_CARDS.map((c, i) => `<a class="card" href="#/ielts/speaking/card-${i}"><h3 dir="ltr">${esc(c.card)}</h3><p dir="ltr">${c.b.map(esc).join(" · ")}</p><small>+ ${c.p3.length} أسئلة Part 3</small></a>`).join("")}</div>
    <h3 class="sub">💬 Part 1 — تدرّب على موضوع واحد</h3>
    <div class="chips">${SPEAK_P1.map((t, i) => `<a class="chip" href="#/ielts/speaking/p1-${i}">${esc(t[0])}</a>`).join("")}</div>
    <h3 class="sub">✍️ Writing Task 2 — 20 موضوعاً</h3>
    <div class="cards">${WRITE_BANK.map((w, i) => `<a class="card" href="#/ielts/writing/wb-${i}"><span class="ipa">${esc(w[1])}</span><h3>${esc(w[0])}</h3><p dir="ltr">${esc(w[2].slice(0, 120))}…</p>${localStorage.getItem("ie-w-wb-" + i) ? "<small>📝 مسودة محفوظة</small>" : ""}</a>`).join("")}</div>`;
}

/* ---------- البرنامج الدراسي ---------- */
function planView() {
  P.iplan = P.iplan || {};
  const total = IELTS_PLAN.reduce((x, w) => x + w.tasks.length, 0), done = Object.values(P.iplan).filter(Boolean).length;
  return `<div class="explain">برنامج <b>8 أسابيع</b> يأخذك من الأساسيات حتى المحاكاة النهائية. <b>ساعة إلى ساعتين يومياً</b>. اضغط على المهمة لتفتحها، وعلّم ✓ عند الانتهاء. بالإضافة: <b>15 دقيقة لفظ يومياً</b> و<b>محادثة واحدة</b> من قسم English.
    <div class="prog"><div class="bar"><i style="width:${done / total * 100}%"></i></div><span>${done}/${total} مهمة</span></div></div>
    ${IELTS_PLAN.map(w => { const d = w.tasks.filter((_, i) => P.iplan[w.w + "-" + i]).length; return `<details class="week" ${d < w.tasks.length && (w.w === 1 || IELTS_PLAN[w.w - 2].tasks.every((_, i) => P.iplan[(w.w - 1) + "-" + i])) ? "open" : ""}><summary><b>الأسبوع ${w.w}</b> — ${esc(w.t)} <span class="muted">${d}/${w.tasks.length}</span></summary>
      <ul class="tasks">${w.tasks.map(([href, t], i) => `<li><label><input type="checkbox" data-iplan="${w.w}-${i}" ${P.iplan[w.w + "-" + i] ? "checked" : ""}></label><a href="${href}">${esc(t)}</a></li>`).join("")}</ul></details>`; }).join("")}`;
}

/* ---------- رسوم Task 1 الإضافية ---------- */
function lineSvg(c) {
  const W = 560, H = 280, pad = 46, cols = ["#5aa9ff", "#ffb648", "#4fd1a5"], n = c.labels.length;
  const X = i => pad + i * (W - pad * 2) / (n - 1), Y = v => H - (v / c.max) * (H - 30);
  let s = `<svg viewBox="0 0 ${W} ${H + 46}" class="chart" dir="ltr">`;
  for (let y = 0; y <= c.max; y += c.max / 6) s += `<line x1="${pad}" x2="${W - pad}" y1="${Y(y)}" y2="${Y(y)}" stroke="#2a3550"/><text x="${pad - 6}" y="${Y(y) + 4}" text-anchor="end" fill="#93a0bb" font-size="11">${y}</text>`;
  c.labels.forEach((l, i) => s += `<text x="${X(i)}" y="${H + 16}" text-anchor="middle" fill="#e8ecf5" font-size="12">${l}</text>`);
  c.series.forEach(([nm, d], k) => { s += `<polyline fill="none" stroke="${cols[k]}" stroke-width="3" points="${d.map((v, i) => X(i) + "," + Y(v)).join(" ")}"/>` + d.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="${cols[k]}"/>`).join("") + `<rect x="${60 + k * 160}" y="${H + 28}" width="12" height="12" fill="${cols[k]}"/><text x="${76 + k * 160}" y="${H + 38}" fill="#e8ecf5" font-size="12">${nm}</text>`; });
  return s + `<text x="10" y="14" fill="#93a0bb" font-size="11">thousands</text></svg>`;
}
const processHtml = st => `<div class="proc" dir="ltr">${st.map((t, i) => `<div><b>${i + 1}</b>${esc(t)}</div>`).join("<span>➜</span>")}</div>`;
const tableHtml = t => `<div class="bandtbl" dir="ltr"><table><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div>`;

/* ---------- مفردات بالموضوع ---------- */
const topicVocabHtml = () => `<h3 class="sub">📚 مفردات IELTS حسب الموضوع (Collocations)</h3><div class="explain">استعمل 2–3 من هذه العبارات في كل إجابة Speaking ومقال Writing — هذا ما يرفع درجة <b>Lexical Resource</b>.</div>
  ${IELTS_TOPIC_VOCAB.map(([t, ws]) => `<details class="gcard week"><summary><b>${t}</b> <span class="muted">${ws.length}</span></summary><div class="list">${ws.map(w => item(w[0], "en", w[1], { cls: "sm" })).join("")}</div></details>`).join("")}`;

/* ---------- الأحداث ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  if (a.dataset.act === "ie-fplay") { const p = FULL_LISTENING.parts[+a.dataset.p]; lPlay({ id: "fl1-" + a.dataset.p, script: p.script }); }
  else if (a.dataset.act === "ie-ffinish") fullFinish(a.dataset.k);
});
document.addEventListener("change", e => {
  const k = e.target.dataset && e.target.dataset.iplan; if (!k) return;
  P.iplan = P.iplan || {}; P.iplan[k] = e.target.checked; if (e.target.checked) { P.xp += 5; touchStreak(); } save(); renderStats();
});
