// Shared course data and helpers. Loaded by every page.
window.COURSE = (function () {
  const chapters = [
    { t: "مدل‌ها و فکر کردن", d: "مدل زبانی واقعاً چه می‌کند، کدام مدل برای کدام کار، و «فکر کردن» چیست.", lessons: [
      { id: "01", t: "مدل زبانی واقعاً چه کار می‌کند؟", d: "از AI تا هوش مصنوعی مولد، پیش‌بینی تکه‌ی بعدی، آموزش، توهم، و فرق مدل با محصول.", a: "همه", file: "lessons/01-what-is-llm.html", min: 15 },
      { id: "02", t: "خانواده‌ی مدل‌ها و انتخاب مدل", d: "رده‌های Fable، Opus، Sonnet و Haiku، معادلشان در ChatGPT و Antigravity، و اینکه کی کدام.", a: "همه", file: "lessons/02-models.html", min: 15 },
      { id: "03", t: "میزان تلاش و «فکر کردن»", d: "سطح‌های تلاش، اثرشان بر کیفیت، سرعت و هزینه.", a: "همه", file: "lessons/03-effort.html", min: 15 }
    ]},
    { t: "توکن و زمینه", d: "مدل با چه واحدی می‌خواند، چه چیزی می‌بیند، و یک پیام چه مسیری طی می‌کند.", lessons: [
      { id: "04", t: "توکن، و چرا فارسی گران‌تر است", d: "شمارش واقعی توکن فارسی و انگلیسی، نیم‌فاصله، «ی/ک» عربی و رقم‌ها، و اینکه سؤال سخت را به چه زبانی بپرسیم.", a: "همه", file: "lessons/04-tokens.html", min: 15 },
      { id: "05", t: "پنجره‌ی زمینه", d: "میز کار مدل: چه چیزی رویش است، چقدر جا دارد، چرا هر پیام کل گفتگو را از نو می‌خواند و چرا میز پر دقت را کم می‌کند.", a: "همه", file: "lessons/05-context.html", min: 15 },
      { id: "06", t: "مسیر یک پیام", d: "از لحظه‌ی فشردن دکمه‌ی ارسال تا پاسخ، ایستگاه‌به‌ایستگاه: بسته، خواندن، فکر، نوشتن، ابزار و کش.", a: "همه", file: "lessons/06-message-path.html", min: 15 }
    ]},
    { t: "محیط‌ها و هارنس", d: "یک مدل در محیط‌های مختلف، و نرم‌افزاری که دور آن پیچیده شده است.", lessons: [
      { id: "07", t: "هارنس چیست؟", d: "موتور و بدنه: چرا یک مدل در دو برنامه رفتار متفاوت دارد.", a: "همه", file: "lessons/07-harness.html", min: 15 },
      { id: "08", t: "وب، دسکتاپ، خط فرمان و API", d: "هر محیط به چه چیزی دسترسی دارد و برای چه کسی است.", a: "همه", file: "lessons/08-environments.html", min: 15 },
      { id: "09", t: "API از نزدیک", d: "مدل بدون هارنس: درخواست، پاسخ و کلید.", a: "فنی", file: "lessons/09-api.html", min: 15 },
      { id: "10", t: "کنترل‌های هارنس", d: "حالت‌های مجوز، پیام وسط کار، برگشت به عقب، و کنترل مرورگر و کامپیوتر.", a: "همه", file: "lessons/10-controls.html", min: 15 }
    ]},
    { t: "کار روزمره", d: "عادت‌هایی که کیفیت کار را بالا و هزینه را پایین نگه می‌دارند.", lessons: [
      { id: "11", t: "سشن و حافظه", d: "مدل چه چیزی را به یاد می‌آورد، و سشن و حافظه چطور کار می‌کنند.", a: "همه", file: "lessons/11-session-memory.html", min: 15 },
      { id: "12", t: "مدیریت زمینه و Compact", d: "فشرده‌سازی، ویرایش پیام قبلی، شاخه یا شروع دوباره: کی کدام، و هر کدام چه چیزی را از بین می‌برد.", a: "همه", file: "lessons/12-context-management.html", min: 15 },
      { id: "13", t: "دستوره‌ی مؤثر (Prompt) و مهندسی زمینه", d: "ویژگی‌های دستوره‌ی خوب، کلی یا جزئی، اثر اینتر و نقطه و بالت، و راه بررسی.", a: "همه", file: "lessons/13-prompting.html", min: 15 },
      { id: "14", t: "سقف استفاده و گفتگوی سرد", d: "سقف پنج‌ساعته و هفتگی در سه ابزار، کش دستوره (Prompt Caching)، و چرا پیام بعد از یک ساعت گران‌تر است.", a: "همه" }
    ]},
    { t: "کار با مستندات", d: "مستند منبع اصلی است و گفتگو موقت: پروژه، پوشه، اندازه‌ی سشن و قواعد نوشتن.", lessons: [
      { id: "15", t: "فایل‌ها و قالب‌ها: چرا Markdown؟", d: "فایل md چیست، با چه بخوانیم، و فرقش با PDF و Word از نگاه مدل.", a: "همه" },
      { id: "16", t: "کار با هوش یعنی کار با مستندات", d: "چرا «یک گفتگوی بی‌پایان» گران، فراموشکار و گم‌شدنی است، و چرخه‌ی درست کار.", a: "همه" },
      { id: "17", t: "پروژه و پوشه: راه‌اندازی درست", d: "پروژه در Claude و ChatGPT، پوشه در Claude Code، Codex و Antigravity، و الگوی پوشه‌ی یک کار.", a: "همه" },
      { id: "18", t: "اندازه‌ی سشن و قواعد مستندسازی", d: "یک سشن یعنی یک کار؛ کی ببندیم، پیش از بستن چه بنویسیم، و مستند خوب چه شکلی است.", a: "همه" }
    ]},
    { t: "افزونه‌ها", d: "راه‌هایی که هارنس را برای کار خودمان شکل می‌دهیم.", lessons: [
      { id: "19", t: "اسکیل", d: "روال‌های کاری بسته‌بندی‌شده که فقط هنگام نیاز خوانده می‌شوند.", a: "همه + ساخت برای فنی" },
      { id: "20", t: "هوک", d: "قاعده‌هایی که خود هارنس قطعی اجرا می‌کند.", a: "همه + ساخت برای فنی" },
      { id: "21", t: "پروتکل MCP", d: "وصل کردن مدل به ابزارها و داده‌های بیرونی.", a: "همه + ساخت برای فنی" },
      { id: "22", t: "نقشه‌ی اکوسیستم", d: "کدام افزونه برای کدام نیاز؛ همه در یک تصویر.", a: "همه" }
    ]},
    { t: "ایجنت‌ها و حلقه‌ها", d: "از یک دستوره (Prompt) تا سیستمی که خودش کار را پیش می‌برد و اصلاح می‌کند.", lessons: [
      { id: "23", t: "تک‌عامل یا ارکستراتور؟", d: "زیرعامل‌ها، مزایا و هزینه‌ها، و کی کدام.", a: "همه" },
      { id: "24", t: "پایپ‌لاین و گردش کار", d: "مراحل از پیش تعیین‌شده در برابر ایجنتی که خودش تصمیم می‌گیرد.", a: "همه" },
      { id: "25", t: "مهندسی حلقه", d: "هدف، بازخورد، شرط توقف و حافظه‌ی بین دورها.", a: "همه" },
      { id: "26", t: "چهار لایه‌ی مهندسی", d: "از دستوره (Prompt) تا حلقه؛ و مفاهیم هم‌خانواده.", a: "همه" }
    ]},
    { t: "داده، امنیت و مسئولیت", d: "چه چیزی کجا می‌ماند، با رمز و اسرار چه کنیم، و مسئولیت با کیست.", lessons: [
      { id: "27", t: "گفتگوی ما کجا ذخیره می‌شود؟", d: "سرور شرکت، پوشه‌ی داده‌های Claude، Codex و Antigravity روی کامپیوتر، دقیقاً چه چیزی در فایل سشن هست، و از بیرون چه دیده می‌شود.", a: "همه" },
      { id: "28", t: "پاک کردن و ردپا", d: "پاک کردن گفتگو چه چیزی را از کجا پاک می‌کند و چه چیزی را نه؛ و چرا رمز لو رفته را باید عوض کرد.", a: "همه" },
      { id: "29", t: "رمزها و اطلاعات محرمانه", d: "مدل از رمز استفاده کند، بی‌آنکه آن را ببیند.", a: "همه" },
      { id: "30", t: "هزینه و انتخاب هوشمند", d: "هزینه‌ی API، عوامل هزینه و هزینه به‌ازای کار انجام‌شده.", a: "همه" },
      { id: "31", t: "مسئولیت و بازبینی: چالش «Looks Good To Me»", d: "چرا کم‌کم نخوانده تأیید می‌کنیم و از طراحی می‌گذریم، انحراف‌های کوچک چطور بزرگ می‌شوند، و قاعده‌های تیم.", a: "همه", file: "lessons/31-responsibility.html", min: 15 }
    ]},
    { t: "کاربرد و آینده", d: "با هوش چه کارهایی می‌شود کرد، و برای آنچه در راه است چطور آماده شویم.", lessons: [
      { id: "32", t: "با هوش چه کارهایی می‌شود کرد؟", d: "نوشتن، کدنویسی و اپ، مالی و کار تکراری؛ با نمونه‌های واقعی و راه پیدا کردن کار مناسب.", a: "همه", file: "lessons/32-use-cases.html", min: 15 },
      { id: "33", t: "وقتی ساختن ارزان می‌شود", d: "موج اپ‌های تازه، چیزهایی که همچنان گران‌اند، و تصمیم بین گشتن، ابزار آماده و ساختن.", a: "همه", file: "lessons/33-cheap-building.html", min: 15 },
      { id: "34", t: "آینده با هوش، و استراتژی ما", d: "چه چیزی اندازه‌گیری شده، چه چیزی نامعلوم است، و استراتژی شخصی، تیمی و ۹۰روزه.", a: "همه", file: "lessons/34-future.html", min: 15 }
    ]}
  ];
  const all = chapters.flatMap((c, ci) => c.lessons.map(l => ({ ...l, ci })));
  const fa = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
  const KEY = "aib-progress-v1";
  // Lesson 33 (future) became 34 on 2026-12-28: move each reader's mark and notes once.
  if (!window.AIB.store.get("aib-renum-34")) {
    const S = window.AIB.store, p = S.get(KEY), n = S.get("aib-notes-v1");
    if (p && p["33"]) { p["34"] = p["33"]; delete p["33"]; S.set(KEY, p); }
    if (Array.isArray(n)) { n.forEach(x => { if (x.l === "33") x.l = "34"; }); S.set("aib-notes-v1", n); }
    S.set("aib-renum-34", 1);
  }
  const load = () => window.AIB.store.get(KEY) || {};
  const save = p => window.AIB.store.set(KEY, p);
  const isDone = id => !!load()[id];
  const setDone = (id, v) => { const p = load(); if (v) p[id] = 1; else delete p[id]; save(p); };
  return { chapters, all, fa, isDone, setDone };
})();

// Prompts look like the message box of a chat app. The buttons are only a picture, so screen readers skip them.
{
  const ico = (c, d) => { const i = document.createElement("span"); i.className = "ci " + c; i.setAttribute("aria-hidden", "true"); i.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19">${d}</svg>`; return i; };
  document.querySelectorAll(".ask").forEach(a => {
    const box = document.createElement("div"), txt = document.createElement("div");
    box.className = "composer"; txt.className = "ctext";
    txt.append(...a.childNodes); box.append(txt); a.append(box); a.classList.add("sim");
  });
  document.querySelectorAll(".composer").forEach(b => {
    b.prepend(ico("add", '<path d="M12 5v14M5 12h14"/>'));
    b.append(ico("mic", '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
      ico("go", '<path d="M12 19V5M6 11l6-6 6 6"/>'));
  });
}

// Shared lesson behaviour: section nav, presentation mode, quiz, done-marker, prev/next.
{
  const C = window.COURSE, fa = C.fa;
  const body = document.body;
  const id = body.dataset.lesson;
  const pages = [...document.querySelectorAll(".slide")];
  let slides = pages; // the slides in play: all of them, or in the short version only some
  if (id) {

  // Prev / next lessons
  const i = C.all.findIndex(l => l.id === id);
  // the nearest lesson in that direction that is already built; the ones still to come are skipped
  const built = d => { for (let k = i + d; C.all[k]; k += d) if (C.all[k].file) return C.all[k]; return null; };
  const pn = document.getElementById("pn");
  if (pn && i >= 0) {
    const cell = (l, cls, label) => !l ? "<span></span>" : l.file
      ? `<a class="${cls}" href="../${l.file}"><small>${label}</small><b>درس ${fa(+l.id)}: ${l.t}</b></a>`
      : `<div class="${cls}"><small>${label} · به‌زودی</small><b>درس ${fa(+l.id)}: ${l.t}</b></div>`;
    pn.innerHTML = cell(built(-1), "pv", "درس قبلی") + cell(built(1), "nx", "درس بعدی");
    const skip = C.all.slice(i + 1).findIndex(l => l.file);
    if (skip > 0) pn.insertAdjacentHTML("afterend", `<p class="small muted">${skip === 1 ? `درس ${fa(+C.all[i + 1].id)} هنوز آماده نیست` : `درس‌های ${fa(+C.all[i + 1].id)} تا ${fa(+C.all[i + skip].id)} هنوز آماده نیستند`}؛ «بعدی» شما را به درس ${fa(+C.all[i + 1 + skip].id)} می‌برد.</p>`);
  }

  // Done marker
  const db = document.getElementById("doneBtn");
  const paintDone = () => { if (!db) return; const d = C.isDone(id);
    db.textContent = d ? "✓ این درس را خوانده‌اید (برداشتن علامت)" : "این درس را خواندم";
    db.classList.toggle("y", !d); };
  if (db) { db.addEventListener("click", () => { C.setDone(id, !C.isDone(id)); paintDone(); }); paintDone(); }

  // Quiz
  const quiz = [...document.querySelectorAll(".q")];
  const scoreEl = document.getElementById("score");
  const paintScore = () => {
    if (!scoreEl) return;
    const done = quiz.filter(q => q.classList.contains("answered"));
    const right = done.filter(q => q.dataset.ok === "1").length;
    scoreEl.textContent = done.length ? `${fa(right)} پاسخ درست از ${fa(quiz.length)} پرسش` : "";
  };
  quiz.forEach(q => {
    const ans = +q.dataset.a;
    q.querySelectorAll("button.o").forEach((b, k) => b.addEventListener("click", () => {
      if (q.classList.contains("answered")) return;
      q.classList.add("answered");
      q.dataset.ok = k === ans ? "1" : "0";
      b.classList.add(k === ans ? "right" : "wrong");
      q.querySelectorAll("button.o")[ans].classList.add("right");
      paintScore();
    }));
  });

  // Side menu: the lesson's sections, beside the text and beside the slides
  const S = window.AIB.store, SIDE = "aib-side-v1", GO = "aib-go-v1", MODE = "aib-mode-v1";
  const L = C.all[i], prevL = built(-1), nextL = built(1);
  const pbar = document.querySelector(".pbar");
  // Short version: a lesson that marks slides with data-core opens with only those. The slides folded after a
  // core slide form its "run"; a button on the core slide opens them in place.
  const LEN = "aib-length-v1", hasCore = pages.some(s => s.hasAttribute("data-core"));
  const isCore = s => s.hasAttribute("data-core") || s === pages[0];
  const opened = new Set(); // core slides whose run is open
  let brief = hasCore && S.get(LEN) !== "full";
  const headOf = s => { let k = pages.indexOf(s); while (!isCore(pages[k])) k--; return pages[k]; };
  const runOf = c => { const r = []; for (let k = pages.indexOf(c) + 1; pages[k] && !isCore(pages[k]); k++) r.push(pages[k]); return r; };
  // sections = slides with data-nav; the slides after one belong to it
  const navOf = s => { let k = pages.indexOf(s); while (k > 0 && !pages[k].dataset.nav) k--; return pages[k]; };
  let secs = [];
  const fold = () => {
    slides = brief ? pages.filter(s => isCore(s) || opened.has(headOf(s))) : pages;
    if (hasCore) {
      body.classList.toggle("brief", brief);
      pages.forEach(s => s.classList.toggle("folded", !slides.includes(s)));
      slides.forEach((s, k) => s.classList.toggle("alt", k % 2 === 1));
    }
    secs = []; let last = null;
    slides.forEach((s, k) => { const h = navOf(s); if (h !== last) { secs.push({ t: h.dataset.nav || "", id: s.id, from: k, n: 0 }); last = h; } secs[secs.length - 1].n++; });
  };
  fold();
  const secOf = k => { let r = 0; secs.forEach((x, m) => { if (x.from <= k) r = m; }); return r; };
  const side = document.createElement("aside");
  side.className = "side"; side.id = "side"; side.setAttribute("aria-label", "بخش‌های درس");
  side.innerHTML = `<div class="sh"><small>فصل ${fa(L.ci + 1)}: ${C.chapters[L.ci].t}</small><b>درس ${fa(+id)}: ${L.t}</b></div>
    <ol></ol>
    <a class="all" href="../index.html#toc">همه‌ی درس‌ها</a>`;
  const listSecs = () => { side.querySelector("ol").innerHTML = secs.map((x, m) => `<li><a href="#${x.id}" data-sec="${m}">${x.t}<em></em></a></li>`).join(""); };
  listSecs();
  document.body.append(side);
  const ICON = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4h14M2 9h14M2 14h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const mkBtn = () => { const b = document.createElement("button"); b.type = "button"; b.className = "btn sbtn"; b.title = "بخش‌های درس (کلید M)";
    b.setAttribute("aria-controls", "side"); b.innerHTML = ICON + "<span>بخش‌ها</span>"; b.addEventListener("click", () => openSide(side.hidden, true)); return b; };
  const wide = () => innerWidth >= 1100;
  const openSide = (v, user) => {
    side.hidden = !v; body.classList.toggle("side-on", v);
    document.querySelectorAll(".sbtn").forEach(b => b.setAttribute("aria-expanded", v));
    if (user && wide()) S.set(SIDE, v ? 1 : 0);
    if (v) keepInView();
  };
  const keepInView = () => { const a = side.querySelector("[aria-current]"); if (a) side.scrollTop = Math.max(0, a.offsetTop - side.clientHeight / 2); };
  const topBar = document.querySelector(".top .wrap");
  if (topBar) topBar.prepend(mkBtn());
  const where = document.createElement("div");
  where.className = "where";
  if (pbar) pbar.prepend(mkBtn(), where);
  let marked = -1;
  const mark = k => {
    if (k === marked) return; marked = k;
    const m = secOf(k);
    side.querySelectorAll("[data-sec]").forEach((a, q) => {
      a.classList.toggle("past", q < m);
      if (q === m) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      a.querySelector("em").textContent = q === m && secs[m].n > 1 ? `${fa(k - secs[m].from + 1)} از ${fa(secs[m].n)}` : "";
    });
    where.innerHTML = `<b>درس ${fa(+id)}: ${L.t}</b><small>${secs[m].t}</small>`;
    if (!side.hidden) keepInView();
  };
  const nearest = () => { const y = innerHeight * 0.35; let k = 0; slides.forEach((s, q) => { if (s.getBoundingClientRect().top <= y) k = q; }); return k; };
  side.addEventListener("click", e => {
    const a = e.target.closest("[data-sec]"); if (!a) return;
    if (body.classList.contains("present")) { e.preventDefault(); show(secs[+a.dataset.sec].from); }
    if (!wide()) openSide(false);
  });
  document.addEventListener("click", e => { if (!wide() && !side.hidden && !side.contains(e.target) && !e.target.closest(".sbtn")) openSide(false); });
  let tick = 0;
  addEventListener("scroll", () => { if (tick || body.classList.contains("present")) return; tick = requestAnimationFrame(() => { tick = 0; if (!body.classList.contains("present")) mark(nearest()); }); }, { passive: true });
  let wasWide = wide();
  addEventListener("resize", () => { if (wide() !== wasWide) { wasWide = wide(); openSide(wasWide && S.get(SIDE) !== 0); } });

  // Presentation mode
  let cur = 0;
  const cnt = document.getElementById("pcnt"), bar = document.getElementById("ptrack");
  const nextB = document.getElementById("pnext"), prevB = document.getElementById("pprev");
  // On the last slide the button names the lesson it opens, so the change of lesson is no surprise.
  const paintNext = () => {
    if (!nextB) return;
    const out = cur === slides.length - 1;
    nextB.classList.toggle("tolesson", out && !!nextL);
    nextB.title = !out ? "" : nextL ? `رفتن به درس ${fa(+nextL.id)}: ${nextL.t}` : "این آخرین درس است";
    if (out && nextL) nextB.innerHTML = `<span>درس بعدی: ${fa(+nextL.id)}</span><span class="lt">${nextL.t}</span>`;
    else nextB.textContent = out ? "پایان؛ فهرست درس‌ها" : "بعدی";
  };
  const show = n => {
    cur = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => s.classList.toggle("on", k === cur));
    if (cnt) cnt.textContent = `${fa(cur + 1)} از ${fa(slides.length)}`;
    if (bar) bar.style.width = ((cur + 1) / slides.length * 100) + "%";
    paintNext();
    if (prevB) { prevB.textContent = cur || !prevL ? "قبلی" : `درس ${fa(+prevL.id)}`; prevB.disabled = !cur && !prevL; }
    mark(cur);
    pin(); label();
    window.scrollTo(0, 0);
    // the address follows the slide, so a reload or a shared link opens the same one
    try { history.replaceState(history.state, "", "#" + slides[cur].id); } catch (e) {}
    document.dispatchEvent(new CustomEvent("slidechange"));
  };
  // Hold the slide's top edge where it first appears, so an answer that opens below never moves what is above it.
  const pin = () => {
    const s = slides[cur], w = s && s.querySelector(".wrap");
    if (!w || !body.classList.contains("present")) return;
    const room = innerHeight - 88, least = Math.min(56, Math.max(20, innerHeight * 0.04));
    const grow = s.querySelector(".why[hidden]") || s.querySelector(".quiz") ? 110 : s.querySelector(".demo,details") ? 40 : 0;
    s.style.setProperty("--pin", Math.max(least, (room - w.offsetHeight - grow) / 2) + "px");
  };
  addEventListener("resize", pin);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(pin);

  // A box with several cases or tabs: the bar's buttons walk through it first, then leave the slide.
  const PV = "[data-pv],#pkPrev,#dgPrev,#prPrev,#gPrev", NX = "[data-nx],#pkNext,#dgNext,#prNext,#gNext";
  const seen = b => b && !b.disabled && !b.closest("[hidden]");
  // the button inside the current slide that this step should press, or null when the box is at its end
  const inner = d => {
    const s = slides[cur], pv = s.querySelector(PV), nx = s.querySelector(NX);
    if (nx) return d > 0 ? (nx.textContent.trim() === "از اول" ? null : nx) : (seen(pv) ? pv : null);
    const go = s.querySelector("#mNext");
    if (d > 0 && seen(go)) return go;
    const t = [...s.querySelectorAll(".ptabs button")], at = t.findIndex(b => b.getAttribute("aria-pressed") === "true");
    return at < 0 ? null : t[at + d] || null;
  };
  const press = b => { const f = document.activeElement; b.click(); if (f && f.isConnected && f !== document.activeElement) f.focus({ preventScroll: true }); };
  const rewind = d => { for (let k = 0, b; k < 60 && (b = inner(d)); k++) press(b); };
  const label = () => {
    if (!nextB || !slides[cur].querySelector(NX + ",.ptabs")) return;
    if (inner(1)) { nextB.classList.remove("tolesson"); nextB.textContent = slides[cur].querySelector(NX) ? "مورد بعدی" : "بعدی"; nextB.title = ""; }
    else paintNext();
    if (prevB) prevB.textContent = inner(-1) && slides[cur].querySelector(PV) ? "مورد قبلی" : "قبلی";
  };
  document.addEventListener("click", () => { if (body.classList.contains("present")) label(); });
  // Past the last slide: the next lesson, still presenting. Before the first: the end of the previous lesson.
  const goLesson = (l, at) => {
    S.set(GO, { l: l.id, at, fs: !!document.fullscreenElement, t: Date.now() });
    location.href = "../" + l.file;
  };
  const step = d => {
    const b = inner(d);
    if (b) { press(b); label(); return; }
    if (d > 0 && cur === slides.length - 1) { if (nextL) goLesson(nextL, "first"); else location.href = "../index.html#toc"; }
    else if (d < 0 && cur === 0) { if (prevL) goLesson(prevL, "last"); }
    else {
      show(cur + d);
      if (slides[cur].querySelector(NX + ",.ptabs")) { rewind(-d); pin(); label(); }
    }
  };
  // Rebuild after a change of version or of an open run, and land on the given slide (or the nearest one still shown).
  const refold = to => {
    fold(); listSecs(); marked = -1; paintLen();
    while (!slides.includes(to)) to = pages[pages.indexOf(to) - 1];
    const k = slides.indexOf(to);
    if (body.classList.contains("present")) { pages.forEach(s => s.classList.remove("on")); show(k); }
    else { to.scrollIntoView(); mark(k); }
  };
  const lenBtns = [];
  const paintLen = () => {
    lenBtns.forEach(b => b.setAttribute("aria-pressed", (b.dataset.len === "brief") === brief));
    document.querySelectorAll("[data-run]").forEach(b => {
      const open = opened.has(pages[+b.dataset.run]);
      b.setAttribute("aria-expanded", open);
      b.textContent = open ? "بستن جزئیات" : `جزئیات بیشتر (${fa(runOf(pages[+b.dataset.run]).length)} صفحه)`;
    });
  };
  // a link straight to a folded slide opens the run it is in
  const reveal = s => { if (s && !slides.includes(s)) { opened.add(headOf(s)); refold(s); return true; } return false; };
  if (hasCore) {
    const picker = () => {
      const g = document.createElement("div");
      g.className = "lenp"; g.setAttribute("role", "group"); g.setAttribute("aria-label", "اندازه‌ی درس");
      [["brief", "مختصر", pages.filter(isCore).length], ["full", "کامل", pages.length]].forEach(([v, t, n]) => {
        const b = document.createElement("button");
        b.type = "button"; b.dataset.len = v; b.innerHTML = `${t} <small>${fa(n)} صفحه</small>`;
        b.addEventListener("click", () => {
          if ((v === "brief") === brief) return;
          const at = slides[body.classList.contains("present") ? cur : nearest()];
          brief = v === "brief"; S.set(LEN, v); opened.clear(); refold(at);
        });
        lenBtns.push(b); g.append(b);
      });
      return g;
    };
    side.querySelector(".sh").append(picker());
    const meta = pages[0].querySelector(".meta");
    if (meta) meta.after(picker());
    pages.forEach((c, k) => {
      const box = document.createElement("div"), b = document.createElement("button");
      box.className = "runbox"; b.type = "button"; b.className = "btn"; box.append(b);
      if (isCore(c)) {
        const run = runOf(c); if (!run.length) return;
        // name what is folded: whole sections by their menu name, single slides by their heading
        const names = [...new Set(run.map(s => { const h = navOf(s); return run.includes(h) ? h.dataset.nav : (s.querySelector("h2") || {}).textContent; }).filter(Boolean))];
        const t = document.createElement("span");
        t.className = "small muted"; t.textContent = names.join("، "); box.append(t);
        b.dataset.run = k;
        b.addEventListener("click", () => { const open = !opened.has(c); if (open) opened.add(c); else opened.delete(c); refold(open ? run[0] : c); });
      } else {
        b.textContent = "بستن جزئیات و ادامه‌ی مختصر";
        b.addEventListener("click", () => { const h = headOf(c), r = runOf(h); opened.delete(h); refold(pages[pages.indexOf(r[r.length - 1]) + 1] || h); });
      }
      c.querySelector(".wrap").append(box);
    });
    paintLen();
  }
  // Presenting is the default. Leaving it is remembered as the reader's choice, until they turn it on again.
  const enter = () => { S.set(MODE, "present"); const k = nearest(); body.classList.add("present"); show(k); };
  const leave = () => {
    const s = slides[cur];
    S.set(MODE, "read");
    body.classList.remove("present");
    try { history.replaceState(history.state, "", location.pathname + location.search); } catch (e) {}
    slides.forEach(x => x.classList.remove("on"));
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    if (s) s.scrollIntoView();
  };
  const fs = () => {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
  };
  document.querySelectorAll("[data-present]").forEach(b => b.addEventListener("click", enter));
  const on = (sel, fn) => { const el = document.getElementById(sel); if (el) el.addEventListener("click", fn); };
  on("pnext", () => step(1));
  on("pprev", () => step(-1));
  on("pexit", leave);
  const exitB = document.getElementById("pexit");
  if (exitB) { exitB.innerHTML = "<span>حالت</span> خواندن"; exitB.title = "دیدن همه‌ی درس در یک صفحه"; }
  on("pfs", fs);
  // some browsers also send the page the Esc that closed full screen; that one must not leave the lesson
  let fsOff = 0;
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) fsOff = Date.now(); });
  document.addEventListener("keydown", e => {
    if (e.target.closest("input,textarea,select")) return;
    if (e.code === "KeyM" && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); openSide(side.hidden, true); return; }
    if (e.key === "Escape" && !wide() && !side.hidden) { openSide(false); return; }
    if (!body.classList.contains("present")) return;
    const k = e.key;
    // a held key must not run through into the next lesson
    if (k === "ArrowLeft" || k === "PageDown" || k === " ") { e.preventDefault(); if (!e.repeat || cur < slides.length - 1) step(1); }
    else if (k === "ArrowRight" || k === "PageUp" || k === "Backspace") { e.preventDefault(); if (!e.repeat || cur > 0) step(-1); }
    else if (k === "Home") show(0);
    else if (k === "End") show(slides.length - 1);
    else if (k === "Escape") {
      // first Esc: out of full screen, same slide; the next one: back to the list of lessons
      if (document.fullscreenElement) fs();
      else if (!e.repeat && Date.now() - fsOff > 500) location.href = "../index.html#toc";
    }
    else if (k === "f" || k === "F" || k === "ف") fs();
  });

  openSide(wide() && S.get(SIDE) !== 0);
  mark(nearest());
  // Arrived from another lesson's presentation: carry on presenting. Browsers drop full screen on a page change
  // and give it back only on a click or key press, so ask again at the first one.
  const hashed = () => slides.findIndex(s => "#" + s.id === location.hash);
  const linked = () => pages.find(s => "#" + s.id === location.hash);
  const go = S.get(GO);
  if (go) S.set(GO, null);
  if (go && go.l === id && Date.now() - go.t < 30000) {
    body.classList.add("present"); show(go.at === "last" ? slides.length - 1 : 0);
    if (go.fs) {
      const again = e => {
        if (e.key === "Escape") return;
        removeEventListener("pointerup", again, true); removeEventListener("keydown", again, true);
        if (body.classList.contains("present") && !document.fullscreenElement && !(e.target.closest && e.target.closest("#pexit,#pfs"))) fs();
      };
      addEventListener("pointerup", again, true); addEventListener("keydown", again, true);
    }
  } else if (S.get(MODE) !== "read" && slides.length) {
    body.classList.add("present"); if (!reveal(linked())) show(Math.max(0, hashed()));
  } else reveal(linked());
  // the lesson's own script fills its boxes after this one, so measure the open slide again
  addEventListener("load", () => { if (body.classList.contains("present")) { pin(); label(); } });
  addEventListener("hashchange", () => { if (reveal(linked())) return; const k = hashed(); if (k >= 0 && body.classList.contains("present")) show(k); });
  }
}

// Slide notes: write a note on the slide in view, then copy every note as one text to hand to Claude.
{
  const C = window.COURSE, fa = C.fa, S = window.AIB.store;
  const KEY = "aib-notes-v1", DRAFT = "aib-notes-draft-v1";
  const load = () => { const v = S.get(KEY); return Array.isArray(v) ? v : []; };
  const save = a => S.set(KEY, a);
  const lesson = document.body.dataset.lesson || "";
  const slides = [...document.querySelectorAll(".slide")];
  const lessonName = id => { const l = C.all.find(x => x.id === id); return l ? `درس ${fa(+id)}: ${l.t}` : "صفحه‌ی اصلی"; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const titleOf = s => ((s.querySelector("h1,h2") || {}).textContent || s.dataset.nav || s.id).trim().replace(/\s+/g, " ");
  const pad = n => String(n).padStart(2, "0");
  const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();

  const current = () => {
    if (!slides.length) return null;
    let s = slides.find(x => x.classList.contains("on"));
    if (!s) {
      const y = innerHeight * 0.35;
      s = slides[0];
      for (const x of slides) if (!x.classList.contains("folded") && x.getBoundingClientRect().top <= y) s = x;
    }
    return { s: s.id, n: slides.indexOf(s) + 1, t: titleOf(s) };
  };

  const exportText = () => {
    const a = load();
    if (!a.length) return "";
    const by = {};
    a.forEach(x => { (by[x.l] = by[x.l] || []).push(x); });
    let out = `یادداشت‌های خودآموز کاربردی هوش مصنوعی — ${fa(a.length)} یادداشت — ${stamp()}\n`;
    Object.keys(by).sort().forEach(l => {
      out += `\n## ${lessonName(l)} [lesson ${l || "home"}]\n`;
      by[l].sort((p, q) => p.n - q.n || String(p.at).localeCompare(String(q.at)))
        .forEach(x => { out += `- اسلاید ${fa(x.n)} «${x.t}» [${x.s}]: ${x.x.replace(/\s*\n+\s*/g, " / ")}\n`; });
    });
    return out;
  };

  const btn = document.createElement("button");
  btn.className = "nbtn"; btn.type = "button"; btn.id = "nBtn";
  btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "nPan");
  btn.title = "یادداشت روی همین اسلاید (کلید N)";
  btn.innerHTML = 'یادداشت <b id="nCnt"></b>';
  const pan = document.createElement("div");
  pan.className = "npan"; pan.id = "nPan"; pan.hidden = true;
  pan.setAttribute("role", "dialog"); pan.setAttribute("aria-label", "یادداشت‌ها");
  pan.innerHTML = `
    <div class="nhd"><div><b id="nWhere"></b><small id="nSub"></small></div><button class="nx" type="button" id="nClose" aria-label="بستن">×</button></div>
    <div id="nWrite">
      <ul class="nlist" id="nList"></ul>
      <label class="small muted" for="nText">یادداشت تازه برای همین اسلاید</label>
      <textarea id="nText" rows="3" placeholder="نظر، اشکال یا پیشنهادتان را بنویسید…"></textarea>
      <div class="nrow"><button class="btn main" type="button" id="nSave">ثبت یادداشت</button><span class="small muted">یا Ctrl + Enter: ثبت و بستن</span></div>
      <hr>
    </div>
    <div class="nrow">
      <button class="btn y" type="button" id="nQuick">کپی همه‌ی یادداشت‌ها</button>
      <button class="btn" type="button" id="nAll">دیدن متن</button>
      <button class="btn" type="button" id="nClear">پاک کردن همه</button>
    </div>
    <div id="nExp" hidden>
      <p class="small" style="margin:10px 0 0">این متن را کپی کنید و در گفتگو با Claude بچسبانید.</p>
      <textarea id="nOut" rows="8" readonly></textarea>
      <div class="nrow">
        <button class="btn y" type="button" id="nCopy">کپی متن</button>
        <button class="btn" type="button" id="nDl">ذخیره در فایل</button>
      </div>
    </div>
    <p class="small muted" id="nMsg" aria-live="polite" style="margin:8px 0 0"></p>`;
  document.body.append(btn, pan);
  const $ = id => document.getElementById(id);
  if (inFrame) $("nDl").hidden = true; // downloads are blocked inside the claude.ai viewer

  let target = null, armed = 0;
  const paint = () => {
    const a = load();
    $("nCnt").textContent = a.length ? fa(a.length) : "";
    $("nClear").hidden = !a.length;
    $("nQuick").hidden = !a.length;
    $("nQuick").textContent = `کپی همه‌ی یادداشت‌ها (${fa(a.length)})`;
    if (!armed) $("nClear").textContent = `پاک کردن همه (${fa(a.length)})`;
    if (!target) {
      $("nWrite").hidden = true;
      $("nWhere").textContent = "یادداشت‌های شما";
      $("nSub").textContent = a.length ? `${fa(a.length)} یادداشت در همه‌ی درس‌ها` : "هنوز یادداشتی ثبت نشده؛ در هر درس، روی هر اسلاید می‌توانید بنویسید.";
      return;
    }
    $("nWrite").hidden = false;
    $("nWhere").textContent = document.body.classList.contains("brief") ? target.t : `اسلاید ${fa(target.n)} از ${fa(slides.length)}: ${target.t}`;
    $("nSub").textContent = lessonName(lesson);
    const mine = a.map((x, i) => ({ ...x, i })).filter(x => x.l === lesson && x.s === target.s);
    $("nList").innerHTML = mine.map(x => `<li><div>${esc(x.x)}<small>${esc(fa(x.at))}</small></div><span class="nact"><button type="button" data-edit="${x.i}">ویرایش</button><button type="button" data-del="${x.i}">حذف</button></span></li>`).join("");
  };
  const refreshOut = () => { $("nOut").value = exportText() || "هنوز یادداشتی ثبت نشده است."; };
  const open = v => {
    pan.hidden = !v; btn.setAttribute("aria-expanded", v);
    if (v) {
      target = current();
      const d = S.get(DRAFT);
      $("nText").value = d && target && d.l === lesson && d.s === target.s ? d.x : "";
      paint();
      if (!$("nExp").hidden) refreshOut();
      if (target) $("nText").focus();
    }
  };

  btn.addEventListener("click", () => open(pan.hidden));
  $("nClose").addEventListener("click", () => { open(false); btn.focus(); });
  $("nText").addEventListener("input", () => { if (target) S.set(DRAFT, { l: lesson, s: target.s, x: $("nText").value }); });
  const add = close => {
    const x = $("nText").value.trim();
    if (!x || !target) return;
    const a = load();
    a.push({ l: lesson, s: target.s, n: target.n, t: target.t, x, at: stamp() });
    save(a); S.set(DRAFT, null);
    $("nText").value = ""; $("nMsg").textContent = ""; paint();
    if (!$("nExp").hidden) refreshOut();
    if (close) {
      open(false); btn.classList.add("saved"); btn.focus();
      setTimeout(() => btn.classList.remove("saved"), 1600);
    } else $("nText").focus();
  };
  $("nSave").addEventListener("click", () => add(false));
  // Ctrl/Cmd + Enter: save and close the panel
  $("nText").addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); add(true); } });
  // edit in place: the note turns into a text box with its own save and cancel
  const editing = () => $("nList").querySelector("textarea");
  const startEdit = b => {
    paint();
    const i = +b.dataset.edit, x = load()[i], li = $("nList").querySelector(`[data-edit="${i}"]`).closest("li");
    if (!x) return;
    li.className = "ned"; li.dataset.i = i;
    li.innerHTML = `<textarea rows="4" aria-label="ویرایش یادداشت"></textarea><div class="nrow"><button class="btn main" type="button" data-ok>ذخیره‌ی تغییر</button><button class="btn" type="button" data-no>انصراف</button></div>`;
    const t = li.querySelector("textarea");
    t.value = x.x; t.focus(); t.setSelectionRange(t.value.length, t.value.length);
  };
  const endEdit = keep => {
    const t = editing(); if (!t) return;
    const i = +t.closest("li").dataset.i, v = t.value.trim();
    if (keep) { if (!v) { t.focus(); return; } const a = load(); if (a[i]) { a[i].x = v; save(a); } }
    paint();
    if (!$("nExp").hidden) refreshOut();
    const back = $("nList").querySelector(`[data-edit="${i}"]`); if (back) back.focus();
  };
  $("nList").addEventListener("keydown", e => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && e.target.matches("textarea")) { e.preventDefault(); endEdit(true); }
  });
  $("nList").addEventListener("click", e => {
    const ed = e.target.closest("[data-edit]");
    if (ed) { startEdit(ed); return; }
    if (e.target.closest("[data-ok]")) { endEdit(true); return; }
    if (e.target.closest("[data-no]")) { endEdit(false); return; }
    const b = e.target.closest("[data-del]");
    if (!b) return;
    const a = load(); a.splice(+b.dataset.del, 1); save(a); paint();
    if (!$("nExp").hidden) refreshOut();
  });
  $("nAll").addEventListener("click", () => { const h = !$("nExp").hidden; $("nExp").hidden = h; if (!h) refreshOut(); });
  // copy: the Clipboard API is often blocked inside the claude.ai viewer, so fall back to a selected textarea + execCommand
  const legacyCopy = t => {
    const ta = document.createElement("textarea");
    ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.append(ta); ta.select(); ta.setSelectionRange(0, t.length);
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); return ok;
  };
  const copyAll = async () => {
    const t = exportText();
    if (!t) { $("nMsg").textContent = "یادداشتی برای کپی نیست."; return; }
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) { ok = legacyCopy(t); }
    if (ok) { $("nMsg").textContent = `${fa(load().length)} یادداشت کپی شد. حالا در گفتگو با Claude بچسبانید؛ بعد از فرستادن، با «پاک کردن همه» جعبه را خالی کنید.`; return; }
    $("nExp").hidden = false; refreshOut(); $("nOut").focus(); $("nOut").select();
    $("nMsg").textContent = "مرورگر اجازه‌ی کپی خودکار نداد؛ متن انتخاب شد، با Ctrl + C کپی کنید.";
  };
  $("nQuick").addEventListener("click", copyAll);
  $("nCopy").addEventListener("click", copyAll);
  $("nDl").addEventListener("click", () => {
    const t = exportText();
    if (!t) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([t], { type: "text/markdown;charset=utf-8" }));
    a.download = `notes-${stamp().replace(/[: ]/g, "-")}.md`;
    document.body.append(a); a.click(); a.remove();
    $("nMsg").textContent = "فایل ذخیره شد؛ می‌توانید آن را در پوشه‌ی پروژه بگذارید یا در گفتگو بفرستید.";
  });
  $("nClear").addEventListener("click", () => {
    if (!load().length) return;
    if (Date.now() - armed > 4000) { armed = Date.now(); $("nClear").textContent = "مطمئنید؟ دوباره بزنید"; setTimeout(() => { armed = 0; paint(); }, 4000); return; }
    save([]); armed = 0; paint(); refreshOut();
    $("nMsg").textContent = "همه‌ی یادداشت‌ها پاک شد.";
  });

  // keys: N (or the same key on a Persian keyboard) opens; Esc closes before it can leave presentation mode
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && !pan.hidden) { e.stopPropagation(); e.preventDefault(); if (editing()) { endEdit(false); return; } open(false); btn.focus(); return; }
    if (e.target.closest("input,textarea,select,[contenteditable]")) return;
    if ((e.key === "n" || e.key === "N" || e.key === "د") && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(pan.hidden); }
  }, true);
  document.addEventListener("slidechange", () => {
    if (pan.hidden || $("nText").value.trim() || editing()) return;
    target = current(); paint();
  });
  document.addEventListener("click", e => { if (e.isTrusted && !pan.hidden && !e.composedPath().includes(pan) && !btn.contains(e.target) && !e.target.closest(".pbar")) open(false); });
  paint();
}
