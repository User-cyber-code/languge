/* =========================================================
   دورة القواعد + محرك التمارين العام (يُستخدم في القواعد وتدريبات IELTS)
   ========================================================= */
const normAns = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”"]/g, "").replace(/[,;:]/g, " ").replace(/[.?!]+\s*$/g, "").replace(/\s+/g, " ").trim();
const QUIZZES = {};

/* quiz HTML — key: مفتاح الحفظ */
function quizHtml(key, qs, off = 0) {
  QUIZZES[key] = qs;
  return `<div class="quiz" data-key="${esc(key)}">${qs.map((q, i) => {
    const n = `<span class="qn">${i + 1 + off}</span>`;
    const qt = String(q.q || "").replace(/^\d+\.\s*/, "");
    let body = "";
    const gapIn = `<input class="gap" autocomplete="off" spellcheck="false">`;
    if (q.t === "mc") body = `<div><div dir="ltr">${esc(qt)}</div><div class="opts">${q.o.map((o, k) => `<label><input type="radio" name="${esc(key)}-${i}" value="${k}"> <span dir="auto">${esc(o)}</span></label>`).join("")}</div></div>`;
    else if (q.t === "gap") body = `<div dir="ltr">${/_{3,}/.test(qt) ? esc(qt).replace(/_{3,}/, gapIn) : esc(qt) + " " + gapIn}</div>`;
    else if (q.t === "dict") body = `<div><button class="sb" data-act="q-say">🔊 اسمع</button> <span class="muted">اكتب ما تسمعه (الكلمة/الرقم المهم):</span> ${gapIn}</div>`;
    else if (q.t === "lmc") body = `<div><button class="sb" data-act="q-say">🔊 اسمع</button><div dir="ltr">${esc(qt)}</div><div class="opts">${q.o.map((o, k) => `<label><input type="radio" name="${esc(key)}-${i}" value="${k}"> <span dir="auto">${esc(o)}</span></label>`).join("")}</div></div>`;
    else if (q.t === "fix") body = `<div><div class="muted">صحّح الخطأ واكتب الجملة كاملة:</div><div dir="ltr" class="wrongs">❌ ${esc(q.q)}</div><input class="gap wide" dir="ltr" autocomplete="off" spellcheck="false" placeholder="✅ Correct sentence..."></div>`;
    else if (q.t === "order") body = `<div><div class="muted">رتّب الكلمات (اضغط بالترتيب):</div><div class="ordbox" dir="ltr"></div><div class="ordw" dir="ltr">${shuffle(q.w).map(w => `<button class="chip" data-act="q-word">${esc(w)}</button>`).join("")}</div><button class="sb" data-act="q-reset">↺ من جديد</button></div>`;
    else if (q.t === "sel") body = `<div dir="ltr">${esc(qt)} <select class="gsel"><option value="">—</option>${q.o.map((o, k) => `<option value="${k}">${esc(o)}</option>`).join("")}</select></div>`;
    return `<div class="qitem" data-i="${i}">${n}${body}<span class="qres"></span></div>`;
  }).join("")}
  <div class="ie-ctrl"><button class="btn primary" data-act="q-check">✔ صحّح التمارين</button><button class="btn" data-act="q-retry">🔁 أعد</button><span class="qscore"></span></div></div>`;
}
function quizCheck(box) {
  const key = box.dataset.key, qs = QUIZZES[key]; let ok = 0;
  qs.forEach((q, i) => {
    const el = $(`.qitem[data-i="${i}"]`, box); let right = false, correct = "";
    if (q.t === "mc" || q.t === "lmc") { const c = $("input:checked", el); right = c && +c.value === q.a; correct = q.o[q.a]; }
    else if (q.t === "sel") { const v = $("select", el).value; right = v !== "" && +v === q.a; correct = q.o[q.a]; }
    else if (q.t === "gap" || q.t === "fix" || q.t === "dict") { const v = normAns($("input", el).value); right = q.a.map(normAns).includes(v); correct = q.a[0]; }
    else if (q.t === "order") { const v = normAns($$(".ordbox .chip", el).map(b => b.textContent).join(" ")); right = v === normAns(q.a); correct = q.a; }
    if (right) ok++;
    el.classList.toggle("right", right); el.classList.toggle("wrong", !right);
    $(".qres", el).innerHTML = right ? `✅ ${q.e ? `<small>${esc(q.e)}</small>` : ""}` : `❌ <b dir="ltr">${esc(correct)}</b>${q.e ? `<br><small>${esc(q.e)}</small>` : ""}`;
  });
  const pct = Math.round(100 * ok / qs.length);
  P.quiz = P.quiz || {}; P.quiz[key] = Math.max(P.quiz[key] || 0, pct); P.xp += ok; save(); touchStreak(); renderStats();
  $(".qscore", box).innerHTML = `<b class="${pct >= 80 ? "yes" : pct >= 50 ? "" : "no"}">${ok}/${qs.length} (${pct}%)</b> ${pct >= 80 ? "🔥 ممتاز!" : "راجع الشرح ثم أعد"}`;
  return ok;
}

/* ---------- صفحات القواعد ---------- */
const LVL_NAMES = { A1: "مبتدئ A1", A2: "أساسي A2", B1: "متوسط B1", B2: "فوق المتوسط B2 (IELTS 6–6.5)", C1: "متقدم C1 (IELTS 7+)" };
function renderGrammar(id) {
  if (id) return grammarLesson(GRAMMAR.find(g => g.id === id));
  const done = GRAMMAR.filter(g => (P.quiz || {})["g:" + g.id] >= 80).length;
  main().innerHTML = `
    <div class="lhead"><div><span class="flag big">📘</span><h1>دورة القواعد الإنجليزية <small>من الصفر حتى IELTS 7+ — شرح بالعربي وتمارين مصححة</small></h1></div></div>
    <div class="explain">كل درس فيه: <b>شرح واضح بالعربي</b> مع جداول ← <b>أخطاء العرب الشائعة</b> ← <b>أمثلة تسمعها وتقولها</b> (القاعدة باللفظ) ← <b>تمارين مصححة</b> (اختيار، فراغات، تصحيح أخطاء، ترتيب جمل). الدرس يُعتبر منجزاً عند 80%+.
      <div class="prog"><div class="bar"><i style="width:${done / GRAMMAR.length * 100}%"></i></div><span>${done}/${GRAMMAR.length} درس منجز</span></div></div>
    ${Object.keys(LVL_NAMES).map(l => { const ls = GRAMMAR.filter(g => g.lvl === l); if (!ls.length) return ""; return `<h3 class="sub">${LVL_NAMES[l]}</h3><div class="cards">${ls.map(g => { const s = (P.quiz || {})["g:" + g.id]; return `<a class="card" href="#/grammar/${g.id}"><span class="ipa">${g.lvl}</span><h3 dir="ltr">${esc(g.t)}</h3><p>${esc(g.ar)}</p><small>${g.quiz.length} تمرين${s != null ? ` · ${s}%` : ""}</small>${s >= 80 ? `<i class="chk">✓</i>` : ""}</a>`; }).join("")}</div>`; }).join("")}`;
}
function grammarLesson(g) {
  if (!g) return renderGrammar();
  const i = GRAMMAR.indexOf(g), nx = GRAMMAR[i + 1], pv = GRAMMAR[i - 1];
  main().innerHTML = `
    <a class="back" href="#/grammar">→ كل دروس القواعد</a>
    <div class="lesson-h"><span class="ipa">${g.lvl}</span><h2 dir="ltr">${esc(g.t)}</h2><span class="muted">${esc(g.ar)}</span></div>
    <div class="explain gbody">${g.body}</div>
    <h3 class="sub">⚠️ أخطاء شائعة</h3>
    <div class="mistakes">${g.mistakes.map(m => `<div class="mk"><span class="bad" dir="ltr">❌ ${esc(m[0])}</span><span class="good" dir="ltr">✅ ${esc(m[1])}</span><small>${esc(m[2])}</small></div>`).join("")}</div>
    <h3 class="sub">🗣 القاعدة بالكلام — اسمع وقل</h3>
    <p class="muted">قل كل جملة حتى 85%+. هكذا تدخل القاعدة لسانك وليس فقط عقلك.</p>
    <div class="list">${g.ex.map(e => item(e[0], "en", e[1])).join("")}</div>
    <h3 class="sub">✍️ التمارين</h3>
    ${quizHtml("g:" + g.id, g.quiz)}
    <div class="ie-ctrl lnav">${pv ? `<a class="btn" href="#/grammar/${pv.id}">→ ${esc(pv.t)}</a>` : ""}${nx ? `<a class="btn primary" href="#/grammar/${nx.id}">${esc(nx.t)} ←</a>` : ""}</div>`;
}

document.addEventListener("click", e => {
  const a = e.target.closest("[data-act]"); if (!a) return;
  const act = a.dataset.act; if (!act.startsWith("q-")) return;
  const box = a.closest(".quiz");
  if (act === "q-check") quizCheck(box);
  else if (act === "q-retry") { $$(".qitem", box).forEach(el => { el.classList.remove("right", "wrong"); $(".qres", el).innerHTML = ""; $$("input[type=radio]", el).forEach(r => r.checked = false); $$("input.gap", el).forEach(r => r.value = ""); $$("select", el).forEach(s => s.value = ""); const ob = $(".ordbox", el); if (ob) { $$(".chip", ob).forEach(c => $(".ordw", el).appendChild(c)); } }); $(".qscore", box).innerHTML = ""; }
  else if (act === "q-say") { const it = a.closest(".qitem"); speak(QUIZZES[box.dataset.key][+it.dataset.i].say, "en"); }
  else if (act === "q-word") { const it = a.closest(".qitem"); const ob = $(".ordbox", it); (a.parentElement === ob ? $(".ordw", it) : ob).appendChild(a); }
  else if (act === "q-reset") { const it = a.closest(".qitem"); $$(".ordbox .chip", it).forEach(c => $(".ordw", it).appendChild(c)); }
});
