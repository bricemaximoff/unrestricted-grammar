/* Shared runtime for the two added pages. Reuses the SAME language key ("lang" in localStorage),
   the same header/footer markup/classes, and SITE_CONFIG from js/config.js as index.html. */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
let lang = localStorage.getItem("lang") || SITE_CONFIG.defaultLang;
if (lang !== "en" && lang !== "id") lang = "en";
const t = (a) => a[lang === "id" ? 1 : 0];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const m = (x) => `<code>${x}</code>`, mb = (x) => `<div class="math">${x}</div>`;
const P = (a) => `<p>${t(a)}</p>`, UL = (arr) => `<ul>${arr.map((a) => `<li>${t(a)}</li>`).join("")}</ul>`;
const OL = (arr) => `<ol>${arr.map((a) => `<li>${t(a)}</li>`).join("")}</ol>`;
const call = (a) => `<div class="call">${t(a)}</div>`;
const sec = (id, h, body) => `<section class="pg" id="${id}"><h2>${t(h)}</h2>${body}</section>`;
const H3 = (a) => `<h3>${t(a)}</h3>`;
const NAV = [["Home","Beranda","home"],["Overview","Ikhtisar","overview"],["Chomsky Hierarchy","Hierarki Chomsky","hierarchy"],["Production Rules","Aturan Produksi","rules"],["Turing Machine","Mesin Turing","tm"],["Video","Video","video"],["About","Tentang","about"],["Quiz","Kuis","quiz"]];
const PAGES = [["context-free-language.html","Context-Free Language","Bahasa Bebas-Konteks"],["applications-of-formal-languages-and-automata.html","Applications","Penerapan"]];
const REL = { ug: ["Previously learned: Unrestricted Grammar (Type-0 Grammar)", "Sebelumnya dipelajari: Tata Bahasa Tak Terbatas (Unrestricted Grammar, Tipe-0)"],
  cfl: ["Context-Free Language (Type-2 Grammar)", "Bahasa Bebas-Konteks (Tata Bahasa Tipe-2)"],
  app: ["Applications of Formal Language Theory and Automata", "Penerapan Teori Bahasa Formal dan Automata"] };
const related = (keys) => `<div class="rel">${keys.map((k) => `<a href="${k === "ug" ? "index.html#overview" : k === "cfl" ? PAGES[0][0] : PAGES[1][0]}"><small>${t(["Related topic","Topik terkait"])}</small>${t(REL[k])}</a>`).join("")}</div>`;
const hdr = (tag, h1, sub) => `<section class="pg pghero"><p class="tag">${t(tag)}</p><h1>${t(h1)}</h1><p class="sub">${t(sub)}</p></section>`;
const chips = (arr) => `<div class="chips">${arr.map(([id, a]) => `<a href="#${id}">${t(a)}</a>`).join("")}</div>`;

/* ---------- diagram helpers (inline SVG, theme variables) ---------- */
const MARK = `<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#9fb0c7"/></marker><marker id="ahb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f87171"/></marker></defs>`;
function fsm(nodes, edges, W, H, on, label) {
  const N = {}; nodes.forEach((n) => N[n.id] = n);
  const rx = 62, ry = 23, hit = (u) => 1 / Math.sqrt((u[0] / rx) ** 2 + (u[1] / ry) ** 2);
  let s = `<svg class="svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${MARK}`;
  edges.forEach((e) => {
    const a = N[e.f], b = N[e.t], cl = "e" + (e.bad ? " bad" : ""), mk = e.bad ? "ahb" : "ah";
    if (e.f === e.t) { s += `<path class="${cl}" d="M ${a.x - 22} ${a.y - ry} C ${a.x - 50} ${a.y - ry - 48},${a.x + 50} ${a.y - ry - 48},${a.x + 22} ${a.y - ry}" marker-end="url(#${mk})"/><text class="lab" x="${a.x}" y="${a.y - ry - 36}">${e.l}</text>`; return; }
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), p = [-dy / L, dx / L], k = e.k || 0;
    const mx = (a.x + b.x) / 2 + p[0] * k, my = (a.y + b.y) / 2 + p[1] * k;
    const nrm = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
    const ua = nrm(mx - a.x, my - a.y), ub = nrm(mx - b.x, my - b.y);
    const sx = a.x + ua[0] * hit(ua), sy = a.y + ua[1] * hit(ua), ex = b.x + ub[0] * (hit(ub) + 5), ey = b.y + ub[1] * (hit(ub) + 5);
    s += `<path class="${cl}" d="M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}" marker-end="url(#${mk})"/>`;
    const side = k === 0 ? -1 : Math.sign(k), qx = (sx + 2 * mx + ex) / 4, qy = (sy + 2 * my + ey) / 4;
    s += `<text class="lab" x="${qx + p[0] * side * 14}" y="${qy + p[1] * side * 14 + 4}">${e.l}</text>`;
  });
  nodes.forEach((n) => {
    const w = rx * 2, h = ry * 2, ls = String(n.l).split("\n");
    if (n.start) s += `<path class="e" d="M ${n.x - rx - 38} ${n.y} L ${n.x - rx - 2} ${n.y}" marker-end="url(#ah)"/>`;
    s += `<rect class="${n.id === on ? "on" : "n"}" x="${n.x - rx}" y="${n.y - ry}" width="${w}" height="${h}" rx="${ry}"/>`;
    if (n.acc) s += `<rect class="a" x="${n.x - rx + 5}" y="${n.y - ry + 5}" width="${w - 10}" height="${h - 10}" rx="${ry - 5}"/>`;
    s += `<text x="${n.x}" y="${n.y + 4 - (ls.length - 1) * 7}">${ls.map((l, i) => `<tspan x="${n.x}" dy="${i ? 14 : 0}">${l}</tspan>`).join("")}</text>`;
  });
  return s + "</svg>";
}
function tree(nodes, links, W, H, label) {
  let s = `<svg class="svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">`;
  links.forEach(([i, j]) => s += `<path class="e" d="M ${nodes[i].x} ${nodes[i].y + 13} L ${nodes[j].x} ${nodes[j].y - 13}"/>`);
  nodes.forEach((n) => { const w = Math.max(38, String(n.l).length * 8 + 16); s += `<rect class="${n.leaf ? "term" : "n"}" x="${n.x - w / 2}" y="${n.y - 13}" width="${w}" height="26" rx="8"/><text class="mono" x="${n.x}" y="${n.y + 4}">${n.l}</text>`; });
  return s + "</svg>";
}
/* expression parse tree for  x + y * z  with the grammar E→E+T|T, T→T*F|F, F→(E)|id */
function exprTree(ids, label) {
  const L = (i) => `id`;
  const nd = [{x:360,y:24,l:"E"},{x:190,y:84,l:"E"},{x:360,y:84,l:"+",leaf:1},{x:530,y:84,l:"T"},{x:190,y:144,l:"T"},{x:190,y:204,l:"F"},{x:190,y:264,l:L(),leaf:1},
    {x:440,y:144,l:"T"},{x:530,y:144,l:"*",leaf:1},{x:620,y:144,l:"F"},{x:440,y:204,l:"F"},{x:440,y:264,l:L(),leaf:1},{x:620,y:204,l:L(),leaf:1}];
  const lk = [[0,1],[0,2],[0,3],[1,4],[4,5],[5,6],[3,7],[3,8],[3,9],[7,10],[10,11],[9,12]];
  let s = tree(nd, lk, 720, 300, label);
  if (ids) s = s.replace("</svg>", [[190,290,ids[0]],[440,290,ids[1]],[620,230,ids[2]]].map(([x, y, v]) => `<text class="lab" x="${x}" y="${y}">(${v})</text>`).join("") + "</svg>");
  return s;
}

/* ---------- page shell: header, footer, language, progress ---------- */
function mount(current, title, render, bind) {
  const draw = () => {
    const y = scrollY;
    document.documentElement.lang = lang; document.title = t(title) + " — Unrestricted Grammar";
    $("#menu").innerHTML = NAV.map((n) => `<a href="index.html#${n[2]}">${t(n)}</a>`).join("") +
      PAGES.map((p, i) => `<a class="newpg${i === current ? " on" : ""}" href="${p[0]}"${i === current ? ' aria-current="page"' : ""}>${t([p[1], p[2]])}</a>`).join("");
    $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    $("#app").innerHTML = render(); bind && bind(); footer();
    $("#toTop").setAttribute("aria-label", t(["Back to top", "Kembali ke atas"])); scrollTo(0, y);
  };
  window.redraw = draw;
  $$(".lang button").forEach((b) => b.onclick = () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); draw(); });
  $("#menuBtn").onclick = () => { const o = $("#menu").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); };
  $("#toTop").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  addEventListener("scroll", () => { const h = document.documentElement; $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1) * 100) + "%"; $("#toTop").style.display = h.scrollTop > 600 ? "block" : "none"; }, { passive: true });
  draw();
}
function footer() {
  const s = SITE_CONFIG.student;
  $("#footer").innerHTML = `<p><b>${t(["Unrestricted Grammar","Tata Bahasa Tak Terbatas"])}</b> · ${t(["Formal Language & Automata Theory","Teori Bahasa Formal & Automata"])}</p>
  <p><a href="index.html">Unrestricted Grammar</a><a href="${PAGES[0][0]}">${t([PAGES[0][1], PAGES[0][2]])}</a><a href="${PAGES[1][0]}">${t([PAGES[1][1], PAGES[1][2]])}</a></p>
  <p>${esc(s.name)} · ${esc(s.nim)} · ${esc(s.className)} · ${esc(s.studyProgram)} · ${esc(s.university)}</p>
  <p>© ${new Date().getFullYear()} ${esc(s.name)}. ${t(["All rights reserved.", "Hak cipta dilindungi."])}</p>`;
}
