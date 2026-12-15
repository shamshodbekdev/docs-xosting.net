// docs.xosting.net: turns content/<NN-section>/<NN-page>.md into static HTML.
//
//   node build.mjs [outDir]          (default: dist)
//
// Each section folder has _section.json ({ "title", "description", "icon" }); each page has a
// front matter block (title, description) and Markdown. Extras on top of Markdown:
//   :::tip Title / :::warning Title / :::note Title ... :::   callout boxes
//   {{plans}} {{tlds}}                                       live tables from the billing API
// Output: one index.html per page (clean URLs), search-index.json, sitemap.xml, robots.txt, 404.
import fs from "node:fs";
import path from "node:path";
import { Marked, Renderer } from "marked";

const BASE = new Renderer();

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const OUT = path.resolve(process.argv[2] || path.join(ROOT, "dist"));
const SITE = "https://docs.xosting.net";
const API = process.env.API || "https://api.xosting.net";
const BUILT = new Date().toISOString().slice(0, 10);

// ------------------------------------------------------------------ helpers
const decode = (s) =>
  String(s)
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
/** Uzbek-friendly slug: o' g' and ’ ‘ ` vanish, everything else becomes a-z0-9- */
const slugify = (s) =>
  decode(String(s).replace(/<[^>]+>/g, ""))
    .toLowerCase()
    .replace(/[ʻʼ'‘’`]/g, "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9а-яёўқғҳ]+/g, "-")
    .replace(/^-+|-+$/g, "");
const stripName = (f) => f.replace(/^\d+-/, "").replace(/\.md$/, "");
const fmt = (n) => Number(n).toLocaleString("ru-RU").replace(/ |,/g, " ");

function frontMatter(src, file) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${file}: no front matter`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
  if (!meta.title || !meta.description) throw new Error(`${file}: title and description are required`);
  return { meta, body: src.slice(m[0].length) };
}

// ------------------------------------------------------------------ live data
async function getJson(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}
const [plans, tlds] = await Promise.all([getJson(`${API}/api/v1/billing/plans`), getJson(`${API}/api/v1/domains/tlds`)]);
const byPrice = (a, b) => Number(a.price) - Number(b.price);
const isReseller = (p) => p.code.startsWith("reseller-");
const hosting = plans.filter((p) => p.service_type === "hosting" && !isReseller(p)).sort(byPrice);
const resellers = plans.filter((p) => p.service_type === "hosting" && isReseller(p)).sort(byPrice);
if (!resellers.length) throw new Error("billing API returned no reseller plans");
if (hosting.length < 4 || !tlds.length) throw new Error("billing API returned no plans or zones");

const unlimited = (v, unit = "") => (v === null || v === undefined ? "Cheksiz" : `${fmt(v)}${unit}`);
const ramText = (mb) => (mb >= 1024 ? `${String(mb / 1024).replace(".", ",")} GB` : `${mb} MB`);
// one row per plan: ten plans read better down the page than across it (phones)
const PLANS_TABLE = `
| Tarif | Oyiga | Yillik to'lovda oyiga | Disk | Saytlar | Pochta | Bazalar | CPU · RAM | Zaxira |
|---|---|---|---|---|---|---|---|---|
${hosting
  .map((p) => {
    const f = p.features;
    const yearly = p.annual_price ? `${fmt(Number(p.annual_price) / 12)} so'm` : "—";
    return `| **${p.name}**${p.is_popular ? " ⭐" : ""} | ${fmt(p.price)} so'm | ${yearly} | ${f.disk_gb} GB | ${unlimited(f.sites)} | ${unlimited(f.mailboxes)} | ${unlimited(f.databases)} | ${f.cpu_percent}% · ${ramText(f.ram_mb)} | ${f.backup ? "Kunlik" : "—"} |`;
  })
  .join("\n")}

Barcha tariflarda trafik cheksiz. Fayllar soni (inode) chegarasi: ${hosting.map((p) => `${p.name} — ${fmt(p.features.inodes)}`).join(", ")}. Yillik to'lovda 20% chegirma.
`;
// reseller plans (billing: reseller-*): totals for all clients, CPU and RAM per client
const RESELLERS_TABLE = `
| Tarif | Oyiga | Yillik to'lovda oyiga | Mijozlar | Disk (jami) | Saytlar | Pochta | Bazalar | Har bir mijozga |
|---|---|---|---|---|---|---|---|---|
${resellers
  .map((p) => {
    const f = p.features;
    const yearly = p.annual_price ? `${fmt(Number(p.annual_price) / 12)} so'm` : "—";
    return `| **${p.name}**${p.is_popular ? " ⭐" : ""} | ${fmt(p.price)} so'm | ${yearly} | ${f.clients} | ${f.disk_gb} GB | ${unlimited(f.sites)} | ${unlimited(f.mailboxes)} | ${unlimited(f.databases)} | ${f.cpu_percent}% CPU · ${ramText(f.ram_mb)} |`;
  })
  .join("\n")}
`;
const TLDS_TABLE = `
| Zona | 1 yil uchun narx |
|---|---|
${tlds
  .slice()
  .sort((a, b) => Number(a.price_per_year) - Number(b.price_per_year))
  .map((t) => `| .${t.tld} | ${fmt(t.price_per_year)} so'm |`)
  .join("\n")}
`;

// ------------------------------------------------------------------ markdown
function renderMarkdown(src, file) {
  const headings = [];
  const marked = new Marked({ gfm: true });
  const used = new Set();
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        let id = slugify(html) || `bolim-${headings.length + 1}`;
        while (used.has(id)) id += "-2";
        used.add(id);
        const text = decode(html.replace(/<[^>]+>/g, ""));
        if (depth === 2 || depth === 3) headings.push({ depth, id, text });
        if (depth === 1) throw new Error(`${file}: use the front matter title instead of "# ${text}"`);
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-label="Havola: ${esc(text)}">#</a>${html}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = (lang || "").split(/\s/)[0];
        const label = { bash: "Terminal", sh: "Terminal", python: "Python", js: "JavaScript", ini: "Sozlama", text: "Matn", env: ".env", nginx: "nginx" }[language] || language || "Kod";
        return `<figure class="code"><figcaption><span>${esc(label)}</span><button type="button" class="copy" data-copy hidden>Nusxalash</button></figcaption><pre tabindex="0"><code class="language-${esc(language)}">${esc(text.replace(/\n$/, ""))}</code></pre></figure>\n`;
      },
      table(token) {
        return `<div class="table-wrap" tabindex="0">${BASE.table.call(this, token)}</div>`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href) && !href.startsWith(SITE);
        return `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ""}${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}${external ? '<span class="ext" aria-hidden="true">↗</span><span class="sr-only"> (yangi oynada)</span>' : ""}</a>`;
      },
    },
  });

  // :::kind Title ... :::  ->  callout boxes (Markdown inside)
  const KINDS = { tip: "Maslahat", note: "Eslatma", warning: "Diqqat" };
  const withCallouts = src.replace(/^:::(tip|note|warning)(?:[ \t]+(.*))?\n([\s\S]*?)^:::\s*$/gm, (_, kind, title, inner) => {
    const body = marked.parse(inner);
    return `<aside class="callout callout-${kind}" role="note"><p class="callout-title">${esc(title || KINDS[kind])}</p>${body}</aside>\n`;
  });
  const filled = withCallouts.replace(/\{\{plans\}\}/g, PLANS_TABLE).replace(/\{\{resellers\}\}/g, RESELLERS_TABLE).replace(/\{\{tlds\}\}/g, TLDS_TABLE);
  if (/\{\{\w+\}\}/.test(filled)) throw new Error(`${file}: unknown placeholder ${filled.match(/\{\{\w+\}\}/)[0]}`);
  return { html: marked.parse(filled), headings };
}

// ------------------------------------------------------------------ read content
const sections = [];
for (const dir of fs.readdirSync(path.join(ROOT, "content")).sort()) {
  const abs = path.join(ROOT, "content", dir);
  if (!fs.statSync(abs).isDirectory()) continue;
  const info = JSON.parse(fs.readFileSync(path.join(abs, "_section.json"), "utf8"));
  const section = { ...info, slug: stripName(dir), pages: [] };
  for (const file of fs.readdirSync(abs).filter((f) => f.endsWith(".md")).sort()) {
    const src = fs.readFileSync(path.join(abs, file), "utf8");
    const { meta, body } = frontMatter(src, file);
    const { html, headings } = renderMarkdown(body, `${dir}/${file}`);
    const text = html.replace(/<figure class="code">[\s\S]*?<\/figure>/g, " ").replace(/<[^>]+>/g, " ").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&[a-z#0-9]+;/g, " ").replace(/\s+/g, " ").trim();
    section.pages.push({ ...meta, slug: stripName(file), url: `/${section.slug}/${stripName(file)}/`, html, headings, text, section });
  }
  sections.push(section);
}
const pages = sections.flatMap((s) => s.pages);

// internal links must point at real pages (or real headings on them)
const known = new Map(pages.map((p) => [p.url, new Set(p.headings.map((h) => h.id))]));
for (const sec of sections) known.set(`/${sec.slug}/`, new Set());
for (const p of pages) {
  for (const [, href] of p.html.matchAll(/href="(\/[^"]*)"/g)) {
    const [u, hash] = href.split("#");
    if (u === "/" || u.startsWith("/assets/")) continue;
    if (!known.has(u)) throw new Error(`${p.url}: link to a missing page ${href}`);
    if (hash && !known.get(u).has(hash)) throw new Error(`${p.url}: link to a missing heading ${href}`);
  }
}

// ------------------------------------------------------------------ layout
const ICONS = {
  phone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  layout: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  python: '<path d="M12 2c-3 0-5 1-5 3v3h5v1H5c-2 0-3 2-3 4.5S3 18 5 18h2v-3c0-2 1.5-3 3.5-3h5c1.5 0 2.5-1 2.5-2.5V5c0-2-2-3-6-3z"/><path d="M12 22c3 0 5-1 5-3v-3h-5v-1h7c2 0 3-2 3-4.5S21 6 19 6h-2v3c0 2-1.5 3-3.5 3h-5C7 12 6 13 6 14.5V19c0 2 2 3 6 3z"/>',
  node: '<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M12 22V12"/><path d="m3 7 9 5 9-5"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  menu: '<line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
};
const icon = (name, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.help}</svg>`;

function sidebar(current) {
  return sections
    .map(
      (s) => `<div class="nav-group"><a class="nav-title" href="/${s.slug}/"${current && current.section === s && !current.url ? ' aria-current="page"' : ""}>${icon(s.icon)}${esc(s.title)}</a><ul>${s.pages
        .map((p) => `<li><a href="${p.url}"${p === current ? ' aria-current="page"' : ""}>${esc(p.title)}</a></li>`)
        .join("")}</ul></div>`,
    )
    .join("");
}

function layout({ title, description, url, body, current = null, toc = "", noindex = false }) {
  const full = title ? `${title} — xosting.net qo'llanmalari` : "xosting.net qo'llanmalari — hosting bo'yicha yordam markazi";
  return `<!DOCTYPE html>
<html lang="uz" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${url}">`}
<meta name="theme-color" content="#f7f7f8">
<meta property="og:type" content="article">
<meta property="og:site_name" content="xosting.net qo'llanmalari">
<meta property="og:title" content="${esc(title || "xosting.net qo'llanmalari")}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:locale" content="uz_UZ">
<link rel="icon" href="/assets/favicon.ico" sizes="any">
<link rel="icon" href="/assets/favicon-32x32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/search-index.json" as="fetch" crossorigin="anonymous" fetchpriority="low">
<script src="/assets/theme.js"></script>
<link rel="stylesheet" href="/assets/style.css?v=${VERSION}">
<script src="/assets/app.js?v=${VERSION}" defer></script>
</head>
<body${current ? "" : ' class="is-home"'}>
<a class="skip" href="#content">Asosiy matnga o'tish</a>
<header class="top">
  <div class="top-inner">
    <button type="button" class="icon-btn menu-btn" data-menu aria-expanded="false" aria-controls="sidebar" aria-label="Bo'limlar menyusi">${icon("menu")}</button>
    <a class="brand" href="/" aria-label="xosting.net qo'llanmalari — bosh sahifa"><img src="/assets/logo-full.png" alt="xosting.net" width="600" height="130"><span class="brand-tag">Qo'llanmalar</span></a>
    <button type="button" class="search-btn" data-search-open aria-haspopup="dialog">${icon("search")}<span>Qo'llanmalardan qidirish…</span><kbd>/</kbd></button>
    <nav class="top-links" aria-label="xosting.net saytlari">
      <a href="https://xosting.net">xosting.net</a>
      <a href="https://my.xosting.net" class="top-cta">Shaxsiy kabinet</a>
    </nav>
    <button type="button" class="icon-btn" data-search-open aria-label="Qidirish">${icon("search", "icon only-mobile")}</button>
    <button type="button" class="icon-btn" data-theme-toggle aria-label="Yorug' yoki qorong'i mavzu">${icon("sun", "icon sun")}${icon("moon", "icon moon")}</button>
  </div>
</header>
<div class="shell${current ? "" : " shell-home"}">
  <aside class="sidebar" id="sidebar" aria-label="Bo'limlar">
    <nav>${sidebar(current)}</nav>
  </aside>
  <main id="content" tabindex="-1">${body}</main>
  ${toc}
</div>
<footer class="foot">
  <div class="foot-inner">
    <p>© ${new Date().getFullYear()} xosting.net · Qo'llanmalar ${BUILT} holatiga ko'ra yangilangan</p>
    <p><a href="https://xosting.net/terms">Foydalanish shartlari</a> · <a href="https://xosting.net/privacy">Maxfiylik siyosati</a> · <a href="https://t.me/xosting_support" target="_blank" rel="noopener noreferrer">Telegram: @xosting_support</a></p>
  </div>
</footer>
<div class="search-dialog" data-search-dialog role="dialog" aria-modal="true" aria-label="Qo'llanmalardan qidirish" hidden>
  <div class="search-panel">
    <div class="search-field">${icon("search")}<input type="search" data-search-input placeholder="Masalan: python, pochta, SSL, domen ulash" aria-label="Qidiruv so'zi" aria-controls="search-results" autocomplete="off" spellcheck="false"><button type="button" class="esc" data-search-close>Esc</button></div>
    <ul id="search-results" class="search-results" role="listbox" aria-label="Natijalar" data-search-results></ul>
    <p class="search-empty" data-search-empty hidden>Hech narsa topilmadi. Boshqa so'z bilan urinib ko'ring yoki <a href="https://t.me/xosting_support" target="_blank" rel="noopener noreferrer">yordamga yozing</a>.</p>
    <p class="search-hint">↑ ↓ tanlash · Enter ochish · Esc yopish</p>
  </div>
</div>
</body>
</html>
`;
}

const helpBox = `<section class="help-box" aria-labelledby="help-title">
  <h2 id="help-title">Javob topa olmadingizmi?</h2>
  <p>Yordam xizmatimiz har kuni ishlaydi. Savolingizni yozing — odatda bir necha daqiqada javob beramiz.</p>
  <div class="help-actions">
    <a class="btn btn-primary" href="https://t.me/xosting_support" target="_blank" rel="noopener noreferrer">${icon("chat")}Telegram: @xosting_support</a>
    <a class="btn" href="https://my.xosting.net/dashboard/support">Kabinetda murojaat ochish</a>
  </div>
</section>`;

// ------------------------------------------------------------------ write
const VERSION = Date.now().toString(36);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "assets"))) fs.copyFileSync(path.join(ROOT, "assets", f), path.join(OUT, "assets", f));
const write = (rel, html) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

pages.forEach((p, i) => {
  const prev = pages[i - 1];
  const next = pages[i + 1];
  const toc = p.headings.length >= 2
    ? `<nav class="toc" aria-label="Ushbu sahifada"><p class="toc-title">Ushbu sahifada</p><ul>${p.headings
        .map((h) => `<li class="d${h.depth}"><a href="#${h.id}">${esc(h.text)}</a></li>`)
        .join("")}</ul></nav>`
    : '<div class="toc" aria-hidden="true"></div>';
  const body = `<article class="doc">
  <nav class="crumbs" aria-label="Joylashuv"><a href="/">Qo'llanmalar</a><span aria-hidden="true">/</span><a href="/${p.section.slug}/">${esc(p.section.title)}</a></nav>
  <h1>${esc(p.title)}</h1>
  <p class="lead">${esc(p.description)}</p>
  <div class="prose">${p.html}</div>
  <nav class="pager" aria-label="Boshqa qo'llanmalar">
    ${prev ? `<a class="prev" href="${prev.url}"><span>${icon("back")}Oldingi</span><strong>${esc(prev.title)}</strong></a>` : "<span></span>"}
    ${next ? `<a class="next" href="${next.url}"><span>Keyingi${icon("arrow")}</span><strong>${esc(next.title)}</strong></a>` : "<span></span>"}
  </nav>
  ${helpBox}
</article>`;
  write(`${p.url}index.html`, layout({ title: p.title, description: p.description, url: p.url, body, current: p, toc }));
});

// section pages: /<section>/ lists its guides
for (const sec of sections) {
  const body = `<article class="doc">
  <nav class="crumbs" aria-label="Joylashuv"><a href="/">Qo'llanmalar</a></nav>
  <h1>${esc(sec.title)}</h1>
  <p class="lead">${esc(sec.description)}</p>
  <ul class="popular section-list">${sec.pages.map((p) => `<li><a href="${p.url}"><strong>${esc(p.title)}</strong><span>${esc(p.description)}</span></a></li>`).join("")}</ul>
  ${helpBox}
</article>`;
  write(`${sec.slug}/index.html`, layout({ title: sec.title, description: sec.description, url: `/${sec.slug}/`, body, current: { section: sec } }));
}

// home
const popular = ["python-ornatish", "python-sayt", "telegram-bot", "domen-ulash", "ssl-sertifikat", "pochta-dasturlari", "balansni-toldirish", "panelga-kirish"]
  .map((slug) => pages.find((p) => p.slug === slug))
  .filter(Boolean);
const home = `<div class="home">
  <section class="hero">
    <p class="eyebrow">Yordam markazi</p>
    <h1>Qanday yordam bera olamiz?</h1>
    <p class="lead">Hosting, domen, pochta, Python va boshqa barcha savollarga bosqichma-bosqich javoblar. Ro'yxatdan o'tish shart emas.</p>
    <button type="button" class="hero-search" data-search-open aria-haspopup="dialog">${icon("search")}<span>Savolingizni yozing: masalan, «python o'rnatish»</span><kbd>/</kbd></button>
  </section>
  <section aria-labelledby="popular-title">
    <h2 id="popular-title" class="home-h2">Ko'p o'qiladigan qo'llanmalar</h2>
    <ul class="popular">${popular.map((p) => `<li><a href="${p.url}"><strong>${esc(p.title)}</strong><span>${esc(p.description)}</span></a></li>`).join("")}</ul>
  </section>
  <section aria-labelledby="sections-title">
    <h2 id="sections-title" class="home-h2">Barcha bo'limlar</h2>
    <div class="cards">${sections
      .map(
        (s) => `<section class="card" aria-labelledby="sec-${s.slug}"><div class="card-head">${icon(s.icon, "icon card-icon")}<h3 id="sec-${s.slug}"><a href="/${s.slug}/">${esc(s.title)}</a></h3></div><p>${esc(s.description)}</p><ul>${s.pages
          .map((p) => `<li><a href="${p.url}">${esc(p.title)}</a></li>`)
          .join("")}</ul></section>`,
      )
      .join("")}</div>
  </section>
  ${helpBox}
</div>`;
write("index.html", layout({ title: "", description: "xosting.net mijozlari uchun qo'llanmalar: hosting, domen, SSL, pochta, Python, Node.js, ma'lumotlar bazalari, to'lovlar va boshqalar.", url: "/", body: home }));

write(
  "404.html",
  layout({
    title: "Sahifa topilmadi",
    description: "Bunday qo'llanma yo'q.",
    url: "/404.html",
    noindex: true,
    body: `<div class="notfound"><p class="big" aria-hidden="true">404</p><h1>Sahifa topilmadi</h1><p class="lead">Bu manzilda qo'llanma yo'q. Qidiruvdan foydalaning yoki bosh sahifaga qayting.</p><div class="help-actions"><button type="button" class="btn btn-primary" data-search-open>${icon("search")}Qidirish</button><a class="btn" href="/">Bosh sahifa</a></div></div>`,
  }),
);

// search index: title, section, headings, description and the start of the text
write(
  "search-index.json",
  JSON.stringify(
    pages.map((p) => ({ u: p.url, t: p.title, s: p.section.title, d: p.description, h: p.headings.map((h) => [h.id, h.text]), x: p.text.slice(0, 6000) })),
  ),
);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", ...sections.map((x) => `/${x.slug}/`), ...pages.map((p) => p.url)]
    .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${BUILT}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
console.log(`built ${pages.length} pages in ${sections.length} sections -> ${OUT}`);
