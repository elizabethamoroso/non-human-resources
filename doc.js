// Turns the owner's answers into the five sheets, and the sheets into a PDF or image.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const KEY = "nhr-file-v1";
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
  // A large photo can exceed the storage limit. Keep the answers even if the photo does not fit.
  set(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { try { localStorage.setItem(KEY, JSON.stringify({ ...d, photo: "" })); } catch {} } }
};
const b64 = s => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0)));

// Compact order code. Stripe accepts letters, digits, - and _ up to 200 characters.
function encodeOrder(d) {
  const src = (d.src || "direct").replace(/[^a-z0-9]/gi, "").slice(0, 12) || "direct";
  return [src, d.pet[0], d.pro, d.bad.join("-"), d.good, b64(d.name + "|" + d.boss)].join("_").slice(0, 200);
}
function decodeOrder(code) {
  try {
    const [src, p, pro, bad, good, ...rest] = code.split("_");
    const [name, boss] = unb64(rest.join("_")).split("|");
    const d = { src, pet: p === "d" ? "dog" : "cat", pro, bad: bad.split("-").map(Number), good: +good, name, boss, note: "", photo: "" };
    return valid(d) ? d : null;
  } catch { return null; }
}
function valid(d) {
  const c = d && CONTENT[d.pet];
  return !!(c && d.name && PRONOUNS[d.pro] && d.bad?.length === 3 && d.bad.every(i => c.bad[i]) && c.good[d.good]);
}
const hash = s => [...s].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7);

const PORTRAIT = {
  cat: `<svg viewBox="0 0 200 220" role="img" aria-label="ID portrait of a cat"><rect width="200" height="220" fill="#8fb3d9"/><path d="M22 220c4-48 34-66 78-66s74 18 78 66z" fill="#e58a2e"/><path d="M72 162c10 26 46 26 56 0l-6 58H78z" fill="#fff3df"/><path d="M44 116 38 38l42 28zM156 116l6-78-42 28z" fill="#e58a2e"/><path d="M52 84 48 54l20 14zM148 84l4-30-20 14z" fill="#f7b9b0"/><ellipse cx="100" cy="112" rx="62" ry="54" fill="#e58a2e"/><path d="M92 60h16l-3 26h-10zM70 66l12-4 3 20zM130 66l-12-4-3 20z" fill="#b9611a"/><ellipse cx="100" cy="136" rx="30" ry="22" fill="#fff3df"/><path d="M60 98h32v6c0 10-7 16-16 16s-16-6-16-16zM108 98h32v6c0 10-7 16-16 16s-16-6-16-16z" fill="#f5e663"/><path d="M58 97h36M106 97h36" stroke="#5b2f0e" stroke-width="5" stroke-linecap="round"/><ellipse cx="77" cy="107" rx="4" ry="9" fill="#1b1b1b"/><ellipse cx="123" cy="107" rx="4" ry="9" fill="#1b1b1b"/><path d="M92 124h16l-8 9z" fill="#d8695f"/><path d="M100 133v7M84 146c8 0 13-2 16-6 3 4 8 6 16 6" stroke="#5b2f0e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M66 134 28 128M66 142l-38 6M134 134l38-6M134 142l38 6" stroke="#fff" stroke-width="2"/><path d="m92 176 8-6 8 6-4 8 6 30-10 6-10-6 6-30z" fill="#b3123c"/></svg>`,
  dog: `<svg viewBox="0 0 200 220" role="img" aria-label="ID portrait of a dog"><rect width="200" height="220" fill="#8fb3d9"/><path d="M18 220c4-46 36-62 82-62s78 16 82 62z" fill="#a8703c"/><path d="M70 164c10 26 50 26 60 0l-8 56H78z" fill="#fbeedd"/><ellipse cx="100" cy="106" rx="56" ry="60" fill="#a8703c"/><path d="M52 62c-28 4-34 46-26 84 16 4 30-18 34-52zM148 62c28 4 34 46 26 84-16 4-30-18-34-52z" fill="#6d421c"/><path d="M92 48h16l8 62H84z" fill="#fbeedd"/><ellipse cx="100" cy="134" rx="34" ry="28" fill="#fbeedd"/><circle cx="76" cy="98" r="9" fill="#1b1b1b"/><circle cx="124" cy="98" r="9" fill="#1b1b1b"/><circle cx="79" cy="95" r="3" fill="#fff"/><circle cx="127" cy="95" r="3" fill="#fff"/><path d="M64 80q10-9 20-3M136 80q-10-9-20-3" stroke="#6d421c" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="122" rx="13" ry="9" fill="#1b1b1b"/><path d="M89 144h22v14c0 14-22 14-22 0z" fill="#e8737d"/><path d="M78 140c10 6 18 4 22-4 4 8 12 10 22 4" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="m92 180 8-6 8 6-4 8 6 26-10 6-10-6 6-26z" fill="#b3123c"/></svg>`
};
const svgImg = (s, w, h, alt) => `<img alt="${alt}" src="data:image/svg+xml,${encodeURIComponent(s.replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" `))}">`;
const PAW = `<svg viewBox="0 0 100 90" aria-hidden="true"><g fill="#23309a"><ellipse cx="18" cy="42" rx="10" ry="14" transform="rotate(-24 18 42)"/><ellipse cx="38" cy="20" rx="11" ry="16" transform="rotate(-8 38 20)"/><ellipse cx="63" cy="20" rx="11" ry="16" transform="rotate(8 63 20)"/><ellipse cx="83" cy="42" rx="10" ry="14" transform="rotate(24 83 42)"/><path d="M50 42c16 0 30 20 27 33-3 12-17 8-27 8s-24 4-27-8c-3-13 11-33 27-33z"/></g></svg>`;

function buildSheets(d) {
  const c = CONTENT[d.pet], pr = PRONOUNS[d.pro], h = hash(d.name.toLowerCase() + d.bad.join());
  const n = esc(d.name), boss = esc(d.boss || "The Management");
  const t = s => esc(s).replace(/\{(\w+)\}/g, (_, k) => k === "n" ? n : pr[k]);
  const bad = d.bad.map(i => c.bad[i]), good = c.good[d.good];
  const title = c.titles[h % c.titles.length];
  // The overall rating is the true average of the six scores on page 2.
  const marks = [4, 9, 14].map(k => 1 + (h >>> k) % 3), nameMark = d.pet === "cat" ? 1 : 3;
  const score = ((marks[0] + marks[1] + marks[2] + 0 + nameMark + 5) / 6).toFixed(1);
  const verdict = score < 1.9 ? "Below expectations, and knows it" : score < 2.3 ? "Meets some expectations, ignores the rest" : "Meets expectations when watched";
  const no = "26-" + String(1000 + h % 9000);
  const w = h % c.witness.length, wit = [c.witness[w], c.witness[(w + 2) % c.witness.length]];
  const head = (name, copy) => `<header class="fh"><div><b>Non-Human Resources</b><span>${c.dept} division</span></div><div class="r"><b>${name}</b><span>File ${no}. ${copy}</span></div></header>`;
  const foot = p => `<footer class="ff"><span>${esc(CONFIG.site)}</span><span>Page ${p} of 5</span></footer>`;
  const box = (l, v, cls = "") => `<div class="bx ${cls}"><small>${l}</small><p>${v}</p></div>`;
  const photo = d.photo ? `<img src="${esc(d.photo)}" alt="Photo of ${n}">` : svgImg(PORTRAIT[d.pet], 500, 600, "ID portrait of a " + d.pet);

  const p1 = `<article class="sheet white">${head("Form 1: Annual performance review", "White copy")}
    <div class="id"><div class="ph">${photo}</div><div class="gr">
      ${box("Employee", `<strong class="nm">${n}</strong>`, "wide")}${box("Position", title, "wide")}
      ${box("Supervisor", boss)}${box("Review period", "Jan 1 to Dec 31, 2026")}</div></div>
    <div class="rate"><div><small>Overall rating</small><strong>${score}</strong><span>out of 5</span></div><p class="stamp">${verdict}</p></div>
    <h3>Summary by human resources</h3>
    <p class="ty">${n} completed another year in the role of ${title}. This office opened a file on three matters:</p>
    <ol class="ty">${bad.map(b => `<li>${b.k}. <b>${b.r}.</b></li>`).join("")}</ol>
    <p class="ty">${n} was invited to discuss these matters and ${d.pet === "cat" ? "left the room" : "brought a toy"}. One positive finding was also recorded. The evidence, the witness statements, and the decision on pay are on the pages that follow.</p>${foot(1)}</article>`;

  const row = (k, r, s) => `<tr><td>${k}</td><td class="ty">${r}</td><td class="sc">${s}</td></tr>`;
  const p2 = `<article class="sheet canary">${head("Form 2: Goals and results", "Canary copy")}
    <h2>${n} had six goals this year.</h2>
    <table><thead><tr><th>Goal</th><th>Result</th><th>Score</th></tr></thead><tbody>
      ${bad.map((b, i) => row(b.k, b.r, marks[i] + "/5")).join("")}
      ${row("Contribution to rent", "$0.00", "0/5")}
      ${row("Response to own name", d.pet === "cat" ? "Heard it. Took no action" : "Yes, and to all other names", nameMark + "/5")}
      ${row(good.k, good.r, "5/5")}</tbody></table>
    <h3>Comment from the reviewer</h3>
    <p class="ty">The score of 5 is correct. We checked it twice. It is the only reason that the overall rating is not lower, and ${n} appears to know this.</p>${foot(2)}</article>`;

  const p3 = `<article class="sheet pink">${head("Form 3: Incident reports", "Pink copy")}
    <h2>What happened, according to people who were there.</h2>
    ${bad.map((b, i) => `<section class="in"><h3>Incident ${i + 1}</h3><p class="ty">${t(b.i)}</p></section>`).join("")}
    ${d.note ? `<section class="in"><h3>Also reported by the supervisor</h3><p class="ty">\u201c${esc(d.note)}\u201d ${n} denies this.</p></section>` : ""}
    <h3>Witness statements</h3><div class="wi">${wit.map(x => `<blockquote><small>${x[0]}</small><p class="ty">\u201c${t(x[1])}\u201d</p></blockquote>`).join("")}</div>${foot(3)}</article>`;

  const p4 = `<article class="sheet gold">${head("Form 4: Improvement plan and pay", "Goldenrod copy")}
    <h2>${n} has ninety days to do the following.</h2>
    <ol class="ty goals">${bad.map(b => `<li>${t(b.p)}</li>`).join("")}</ol>
    <h3>Decision on pay</h3>
    <div class="gr pay">${box("Employee asked for", c.ask, "wide")}${box("Decision", "Denied. Meals, housing, and medical stay fully paid.", "wide")}${box("Bonus", "One (1) treat")}${box("Payable", "On delivery of this form")}</div>
    <h3>Response from the employee</h3><p class="ty">${c.reply}</p>${foot(4)}</article>`;

  const p5 = `<article class="sheet cert">${head("Form 5: Final decision", "Employee copy")}
    <div class="cm"><p>After a full review of the year 2026, this office confirms</p><h2>${n}</h2><p>in the position of ${title}</p><strong>for life.</strong>
    <p class="ty warm">${t(good.s)}</p><p>The position was never at risk.</p></div>
    <div class="sg"><div><i class="paw">${svgImg(PAW, 200, 180, "")}</i><small>${n}, employee</small></div><div><i class="hand">${boss}</i><small>Supervisor</small></div></div>${foot(5)}</article>`;
  return [p1, p2, p3, p4, p5];
}

// Draw one sheet at fixed letter size, off screen, so the export looks the same from any phone.
async function sheetCanvas(html) {
  const box = document.createElement("div");
  box.className = "export"; box.innerHTML = html; document.body.append(box);
  try {
    await document.fonts.ready;
    await Promise.all([...box.querySelectorAll("img")].map(i => i.decode().catch(() => {})));
    return await html2canvas(box.firstElementChild, { scale: 2, backgroundColor: null, logging: false, windowWidth: 1200 });
  } finally { box.remove(); }
}
function saveBlob(blob, name) {
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
const fileName = d => (d.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "pet") + "-2026-review";
async function savePage(d, i) {
  const cv = await sheetCanvas(buildSheets(d)[i]);
  saveBlob(await new Promise(r => cv.toBlob(r, "image/png")), `${fileName(d)}-page-${i + 1}.png`);
}
async function savePdf(d, tick) {
  const pdf = new jspdf.jsPDF({ unit: "pt", format: "letter" }), s = buildSheets(d);
  for (let i = 0; i < s.length; i++) {
    tick?.(i + 1); const cv = await sheetCanvas(s[i]);
    if (i) pdf.addPage();
    pdf.addImage(cv.toDataURL("image/jpeg", .92), "JPEG", 0, 0, 612, 792);
  }
  saveBlob(pdf.output("blob"), fileName(d) + ".pdf");
}
