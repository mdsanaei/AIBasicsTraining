// Shared lesson behaviour: section nav, presentation mode, quiz, done-marker, prev/next.
{
  const C = window.COURSE, fa = C.fa;
  const body = document.body;
  const id = body.dataset.lesson;
  const slides = [...document.querySelectorAll(".slide")];

  // Section nav (reading mode)
  const nav = document.getElementById("secnav");
  if (nav) nav.innerHTML = slides.filter(s => s.dataset.nav)
    .map(s => `<a href="#${s.id}">${s.dataset.nav}</a>`).join("");

  // Prev / next lessons
  const i = C.all.findIndex(l => l.id === id);
  const pn = document.getElementById("pn");
  if (pn && i >= 0) {
    const cell = (l, cls, label) => !l ? "<span></span>" : l.file
      ? `<a class="${cls}" href="../${l.file}"><small>${label}</small><b>درس ${fa(+l.id)}: ${l.t}</b></a>`
      : `<div class="${cls}"><small>${label} · به‌زودی</small><b>درس ${fa(+l.id)}: ${l.t}</b></div>`;
    pn.innerHTML = cell(C.all[i - 1], "pv", "درس قبلی") + cell(C.all[i + 1], "nx", "درس بعدی");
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

  // Presentation mode
  let cur = 0;
  const cnt = document.getElementById("pcnt"), bar = document.getElementById("ptrack");
  const show = n => {
    cur = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, k) => s.classList.toggle("on", k === cur));
    if (cnt) cnt.textContent = `${fa(cur + 1)} از ${fa(slides.length)}`;
    if (bar) bar.style.width = ((cur + 1) / slides.length * 100) + "%";
    window.scrollTo(0, 0);
  };
  const enter = () => {
    // start from the slide nearest the top of the screen
    const y = window.scrollY + 80;
    let k = 0; slides.forEach((s, j) => { if (s.offsetTop <= y) k = j; });
    body.classList.add("present"); show(k);
  };
  const leave = () => {
    const s = slides[cur];
    body.classList.remove("present");
    slides.forEach(x => x.classList.remove("on"));
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    if (s) s.scrollIntoView();
  };
  const fs = () => {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
  };
  document.querySelectorAll("[data-present]").forEach(b => b.addEventListener("click", enter));
  const on = (sel, fn) => { const el = document.getElementById(sel); if (el) el.addEventListener("click", fn); };
  on("pnext", () => show(cur + 1));
  on("pprev", () => show(cur - 1));
  on("pexit", leave);
  on("pfs", fs);
  document.addEventListener("keydown", e => {
    if (!body.classList.contains("present")) return;
    if (e.target.closest("input,textarea,select")) return;
    const k = e.key;
    if (k === "ArrowLeft" || k === "PageDown" || k === " ") { e.preventDefault(); show(cur + 1); }
    else if (k === "ArrowRight" || k === "PageUp" || k === "Backspace") { e.preventDefault(); show(cur - 1); }
    else if (k === "Home") show(0);
    else if (k === "End") show(slides.length - 1);
    else if (k === "Escape") leave();
    else if (k === "f" || k === "F" || k === "ف") fs();
  });
}
