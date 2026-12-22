// Colour theme + light/dark picker. Loaded in <head> so the saved look applies before first paint.
(function () {
  const KEY = "aib-look-v1";
  const PAL = [
    { id: "amber", n: "کهربا", bg: "#fffcf6", ink: "#241c14", acc: "#ffc94a" },
    { id: "turquoise", n: "فیروزه", bg: "#fbfaf5", ink: "#11292a", acc: "#2fb3a5" },
    { id: "lapis", n: "لاجورد", bg: "#fcf9f1", ink: "#18224d", acc: "#e2b23a" },
    { id: "pomegranate", n: "انار", bg: "#fffaf7", ink: "#2b1216", acc: "#d23a4f" },
    { id: "olive", n: "زیتون", bg: "#fbfaf2", ink: "#23261a", acc: "#eea21f" },
    { id: "graphite", n: "مداد", bg: "#ffffff", ink: "#1b1b1b", acc: "#ff6b3d" }
  ];
  const MODES = [["auto", "خودکار"], ["light", "روشن"], ["dark", "تیره"]];
  const root = document.documentElement;
  let look = { p: "amber", m: "auto" };
  try { look = Object.assign(look, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const apply = () => {
    if (look.p === "amber") root.removeAttribute("data-palette"); else root.dataset.palette = look.p;
    if (look.m === "auto") root.removeAttribute("data-mode"); else root.dataset.mode = look.m;
  };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(look)); } catch (e) {} };
  apply();

  document.addEventListener("DOMContentLoaded", () => {
    const bar = document.querySelector(".top .wrap");
    if (!bar) return;
    const box = document.createElement("div");
    box.className = "look";
    box.innerHTML = `
      <button class="btn" type="button" id="lookBtn" aria-expanded="false" aria-controls="lookP">
        <span class="dots" aria-hidden="true"><i style="background:var(--ink)"></i><i style="background:var(--yellow)"></i><i style="background:var(--panel2)"></i></span>رنگ‌ها
      </button>
      <div class="lookp" id="lookP" hidden role="dialog" aria-label="انتخاب رنگ‌بندی">
        <h4>رنگ‌بندی</h4>
        <div class="sw">${PAL.map(p => `<button type="button" data-p="${p.id}"><span class="chip" style="background:${p.bg}"><b style="background:${p.ink}"></b><s style="background:${p.acc}"></s></span>${p.n}</button>`).join("")}</div>
        <h4 style="margin-top:14px">روشنایی</h4>
        <div class="seg">${MODES.map(([id, n]) => `<button type="button" data-m="${id}">${n}</button>`).join("")}</div>
        <p class="hint">انتخاب شما فقط در همین مرورگر ذخیره می‌شود و روی همه‌ی درس‌ها اعمال می‌شود.</p>
      </div>`;
    const before = bar.querySelector("[data-present]") || bar.lastElementChild;
    bar.insertBefore(box, before && before.matches(".btn,[data-present]") ? before : null);

    const btn = box.querySelector("#lookBtn"), pop = box.querySelector("#lookP");
    const paint = () => {
      box.querySelectorAll("[data-p]").forEach(b => b.setAttribute("aria-pressed", b.dataset.p === look.p));
      box.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === look.m));
    };
    const open = v => { pop.hidden = !v; btn.setAttribute("aria-expanded", v); };
    btn.addEventListener("click", e => { e.stopPropagation(); open(pop.hidden); });
    pop.addEventListener("click", e => {
      e.stopPropagation();
      const p = e.target.closest("[data-p]"), m = e.target.closest("[data-m]");
      if (p) look.p = p.dataset.p;
      if (m) look.m = m.dataset.m;
      if (p || m) { apply(); save(); paint(); }
    });
    document.addEventListener("click", () => open(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) { open(false); btn.focus(); } });
    paint();
  });
})();
