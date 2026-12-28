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

// Wiki sidebar: open and close folders, filter by title, and a show/hide button on small screens
const side = document.getElementById("side");
if (side) {
  const nav = side.querySelector("nav"), filter = side.querySelector("input"), none = side.querySelector(".none");
  const folders = [...side.querySelectorAll(".line button")].map((b) => ({ b, ul: b.closest("li").querySelector("ul") }));
  const show = ({ b, ul }, open) => { b.setAttribute("aria-expanded", open); ul.hidden = !open; };
  folders.forEach((f) => f.b.addEventListener("click", () => show(f, f.ul.hidden)));

  const menu = side.querySelector(":scope > button");
  menu.addEventListener("click", () => menu.setAttribute("aria-expanded", side.classList.toggle("open")));

  let before;
  filter.addEventListener("input", () => {
    const q = filter.value.trim().toLowerCase();
    before ??= folders.map((f) => !f.ul.hidden);
    const visit = (li, inherited) => {
      const hit = inherited || li.querySelector("a").textContent.toLowerCase().includes(q);
      const kids = [...li.querySelectorAll(":scope > ul > li")].map((k) => visit(k, hit));
      li.hidden = !(hit || kids.includes(true));
      return !li.hidden;
    };
    const any = [...nav.querySelectorAll(":scope > ul > li")].map((li) => visit(li, false)).includes(true);
    folders.forEach((f, i) => show(f, q ? true : before[i]));
    if (!q) before = undefined;
    none.hidden = any;
  });

  // Keep the current note in view when the list is long
  const here = nav.querySelector("[aria-current]");
  if (here && here.offsetTop > nav.clientHeight) nav.scrollTop = here.offsetTop - nav.clientHeight / 2;
}
