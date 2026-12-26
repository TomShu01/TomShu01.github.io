// Light / dark
const root = document.documentElement;
document.getElementById("theme").addEventListener("click", () => {
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

// Homepage tiles: flip under the pointer. Touch taps flip too.
const flip = (e) => e.target.closest?.(".tile")?.classList.toggle("on");
const play = document.getElementById("play");
play?.addEventListener("click", flip);
play?.querySelectorAll(".tile").forEach((t) =>
  t.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") t.classList.toggle("on"); }));

// Search
const dlg = document.getElementById("search");
const input = dlg.querySelector("input"), list = dlg.querySelector("ul"), status = dlg.querySelector("p");
let index;
async function openSearch() {
  if (dlg.open) return;
  dlg.showModal();
  input.select();
  if (!index) {
    try { index = await (await fetch(dlg.dataset.index)).json(); }
    catch { status.textContent = "Search couldn’t load. Check your connection and reopen it."; return; }
  }
  render();
}
function render() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  const score = (p) => {
    let s = 0;
    for (const w of words) {
      const hit = (p.title.toLowerCase().includes(w) && 8) || ((p.topics + " " + p.desc).toLowerCase().includes(w) && 4) || (p.text.toLowerCase().includes(w) && 1);
      if (!hit) return 0;
      s += hit;
    }
    return s || 1;
  };
  const hits = index.map((p) => [score(p), p]).filter(([s]) => s).sort((a, b) => b[0] - a[0]).slice(0, 8);
  list.replaceChildren(...hits.map(([, p]) => {
    const li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b"), s = document.createElement("span");
    a.href = p.url; b.textContent = p.title; s.textContent = [p.in, p.desc].filter(Boolean).join(": ");
    a.append(b, s); li.append(a);
    return li;
  }));
  status.textContent = hits.length ? "" : "Nothing matches. Try a shorter or different word.";
}
document.getElementById("search-open").addEventListener("click", openSearch);
input.addEventListener("input", () => index && render());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", (e) => {
  const links = [...list.querySelectorAll("a")], i = links.indexOf(document.activeElement);
  if (e.key === "ArrowDown") { e.preventDefault(); links[Math.min(i + 1, links.length - 1)]?.focus(); }
  if (e.key === "ArrowUp") { e.preventDefault(); (i > 0 ? links[i - 1] : input).focus(); }
  if (e.key === "Enter" && document.activeElement === input) links[0]?.click();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});
