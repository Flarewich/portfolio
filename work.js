/* =========================================================
   Flarewich — страница «Все работы».
   Кейсы берутся из блока «Работы» на главной (index.html):
   новый проект достаточно добавить туда (с атрибутом data-cat),
   и он сам появится здесь. data-featured — показывать на главной.
   ========================================================= */
(() => {
  const grid = document.getElementById("casesGrid");
  const filters = document.getElementById("filters");
  const sub = document.getElementById("wpSub");
  if (!grid) return;

  function show(f) {
    let i = 0;
    grid.querySelectorAll(".case").forEach((c) => {
      const on = f === "all" || c.dataset.cat === f;
      c.classList.toggle("is-hidden", !on);
      c.classList.remove("in");
      if (on) setTimeout(() => c.classList.add("in"), 40 + i++ * 70);
    });
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    try { history.replaceState(null, "", f === "all" ? location.pathname : "#" + f); } catch (e) {}
  }

  fetch("index.html", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const cases = doc.querySelectorAll(".cases-home > .case");
      cases.forEach((c) => {
        const el = document.importNode(c, true);
        el.classList.remove("reveal", "case-rev");
        el.removeAttribute("style");
        grid.appendChild(el);
      });
      // счётчики в фильтрах
      const all = grid.querySelectorAll(".case");
      filters.querySelectorAll("button").forEach((b) => {
        const n = b.dataset.f === "all" ? all.length : grid.querySelectorAll(`.case[data-cat="${b.dataset.f}"]`).length;
        b.querySelector("small").textContent = n;
        if (!n) b.hidden = true;
      });
      sub.dataset.n = all.length;
      if (window.i18nRefresh) window.i18nRefresh(grid);
      const start = (location.hash || "").slice(1);
      show(filters.querySelector(`[data-f="${start}"]`) && start ? start : "all");
    })
    .catch(() => {
      grid.innerHTML = '<p class="work-empty">Не удалось загрузить работы. <a class="link-arrow" href="index.html#work">Открыть на главной</a></p>';
    });

  filters.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) show(b.dataset.f);
  });
})();
