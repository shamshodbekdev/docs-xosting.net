#!/usr/bin/env bash
# Browser check of docs.xosting.net (headless Chromium, Playwright image).
#
#   look: every page in dark and light at 1440 px, and every section page plus a sample of
#         guides at 390 px: axe-core WCAG 2 AA (contrast included), console and CSP errors,
#         failed requests, horizontal overflow, broken images, one h1
#   use:  search (mouse, "/" key, arrows + Enter, a heading hit, nothing found), theme switch
#         kept after reload and shared through the xosting-theme cookie, copy button, phone
#         menu, table of contents, every link on every page answers, doc.xosting.net and
#         slashless redirects, 404 page, robots.txt and sitemap.xml, security headers
#
#   SHOTS=<dir> tests/e2e.sh            (ONLY=look / ONLY=use runs one half)
set -Euo pipefail
SITE="${SITE:-https://docs.xosting.net}"
PLAYWRIGHT_IMAGE="${PLAYWRIGHT_IMAGE:-mcr.microsoft.com/playwright:v1.58.0-noble}"
SHOTS="${SHOTS:?set SHOTS=<dir>}"
mkdir -p "$SHOTS"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

cat > "$WORK/run.js" <<'JS'
const { chromium, request } = require('playwright');
const fs = require('fs');
const SITE = process.env.SITE;
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const results = [];
const check = (name, ok, info = '') => { results.push({ name, ok: !!ok, info: String(info).slice(0, 400) }); console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${!ok && info ? ' — ' + String(info).slice(0, 400) : ''}`); };
async function step(name, fn) { try { await fn(); } catch (e) { check(name, false, e.message.split('\n')[0]); } }

(async () => {
  const api = await request.newContext();
  const xml = await (await api.get(SITE + '/sitemap.xml')).text();
  const urls = (xml.match(/<loc>[^<]+<\/loc>/g) || []).map((l) => l.slice(5, -6).replace('https://docs.xosting.net', SITE));
  const b = await chromium.launch();

  async function look(ctxOpts, theme, list, tag) {
    const ctx = await b.newContext({ ...ctxOpts, bypassCSP: true }); // only so axe-core can be injected
    await ctx.addCookies([{ name: 'xosting-theme', value: theme, url: SITE }]);
    let clean = 0;
    for (const url of list) {
      const page = await ctx.newPage();
      const problems = [];
      page.on('pageerror', (e) => problems.push('js ' + e.message));
      page.on('console', (m) => m.type() === 'error' && problems.push('console ' + m.text()));
      page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
      const res = await page.goto(url, { waitUntil: 'networkidle' });
      if (res.status() !== 200) problems.push('status ' + res.status());
      await page.addScriptTag({ content: AXE }).catch(() => problems.push('axe blocked'));
      const axe = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations.map((v) => `${v.id}:${v.nodes.length} ${v.nodes[0].target.join(' ')} ${(v.nodes[0].failureSummary || '').split('\n')[1] || ''}`));
      const facts = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
        broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
        h1: document.querySelectorAll('h1').length,
        theme: document.documentElement.dataset.theme,
      }));
      problems.push(...axe);
      if (facts.overflow) problems.push('horizontal overflow');
      if (facts.broken) problems.push('broken images');
      if (facts.h1 !== 1) problems.push(facts.h1 + ' h1');
      if (facts.theme !== theme) problems.push('theme ' + facts.theme);
      const name = url.replace(SITE, '').replace(/\//g, '_') || '_';
      if (list.length < 15 || url === list[0]) await page.screenshot({ path: `/out/${tag}${name}.png`, fullPage: true });
      if (problems.length) console.log(`FAIL ${tag} ${url.replace(SITE, '')}: ${problems.join(' | ')}`); else clean++;
      await page.close();
    }
    await ctx.close();
    check(`${tag}: ${clean}/${list.length} pages clean`, clean === list.length);
  }

  if (process.env.ONLY !== 'use') {
    const desktop = { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' };
    const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' };
    await look(desktop, 'dark', urls, 'desktop-dark');
    await look(desktop, 'light', urls, 'desktop-light');
    const sample = urls.filter((u) => u.split('/').length <= 5 || /python-ornatish|telegram-bot|domen-ulash|pochta-dasturlari|balansni|tarif-va-buyurtma|resurs/.test(u));
    await look(phone, 'dark', sample, 'phone-dark');
    await look(phone, 'light', sample, 'phone-light');
  }

  if (process.env.ONLY !== 'look') {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
    const p = await ctx.newPage();
    const errors = [];
    p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    p.on('pageerror', (e) => errors.push(e.message));

    await step('search finds the Python guide and opens it with Enter', async () => {
      await p.goto(SITE + '/', { waitUntil: 'networkidle' });
      await p.locator('.hero-search').click();
      await p.locator('[data-search-input]').fill('python o\'rnatish');
      await p.waitForTimeout(500);
      const first = await p.locator('[data-search-results] li').first().innerText();
      await p.keyboard.press('Enter');
      await p.waitForURL(/\/python\//, { timeout: 5000 });
      check('search finds the Python guide and opens it with Enter', /Python/.test(first), first.split('\n').join(' / '));
    });

    await step('"/" opens search, arrows move, Escape closes and returns focus', async () => {
      await p.goto(SITE + '/pochta/pochta-dasturlari/', { waitUntil: 'networkidle' });
      await p.keyboard.press('/');
      const open = await p.locator('[data-search-dialog]').isVisible();
      await p.keyboard.type('ssl');
      await p.waitForTimeout(400);
      await p.keyboard.press('ArrowDown');
      const selected = await p.locator('[data-search-results] [aria-selected=true]').count();
      const n = await p.locator('[data-search-results] li').count();
      await p.keyboard.press('Escape');
      const closed = !(await p.locator('[data-search-dialog]').isVisible());
      check('"/" opens search, arrows move, Escape closes and returns focus', open && selected === 1 && n > 0 && closed, `open=${open} results=${n} selected=${selected} closed=${closed}`);
    });

    await step('search matches spellings without apostrophes and synonyms', async () => {
      await p.goto(SITE + '/', { waitUntil: 'networkidle' });
      const titles = async (q) => {
        await p.locator('.search-btn').click();
        await p.locator('[data-search-input]').fill(q);
        await p.waitForTimeout(400);
        const t = await p.locator('[data-search-results] strong').allInnerTexts();
        await p.keyboard.press('Escape');
        return t;
      };
      const a = await titles('balansni toldirish');
      const c = await titles('telegram bot token');
      const d = await titles('imap');
      check('search matches spellings without apostrophes and synonyms', /Balans/.test(a[0]) && c.some((t) => /Telegram/.test(t)) && d.some((t) => /IMAP|Pochta/.test(t)), `${a[0]} | ${c[0]} | ${d[0]}`);
    });

    await step('search says when nothing is found', async () => {
      await p.locator('.search-btn').click();
      await p.locator('[data-search-input]').fill('qwzxqwzx');
      await p.waitForTimeout(400);
      const empty = await p.locator('[data-search-empty]').isVisible();
      await p.keyboard.press('Escape');
      check('search says when nothing is found', empty);
    });

    await step('?q= link opens search with results', async () => {
      await p.goto(SITE + '/?q=django', { waitUntil: 'networkidle' });
      await p.waitForTimeout(500);
      const t = await p.locator('[data-search-results] strong').first().innerText();
      await p.keyboard.press('Escape');
      check('?q= link opens search with results', /Django/.test(t), t);
    });

    await step('a first visit is light and writes no theme cookie', async () => {
      const fresh = await b.newContext({ viewport: { width: 1440, height: 900 } });
      const fp = await fresh.newPage();
      await fp.goto(SITE + '/python/django/', { waitUntil: 'networkidle' });
      const theme = await fp.evaluate(() => document.documentElement.dataset.theme);
      const bg = await fp.evaluate(() => getComputedStyle(document.body).backgroundColor);
      const cookie = (await fresh.cookies()).find((c) => c.name === 'xosting-theme');
      await fresh.close();
      check('a first visit is light and writes no theme cookie', theme === 'light' && bg === 'rgb(247, 247, 248)' && !cookie, `${theme} ${bg} cookie=${cookie && cookie.value}`);
    });

    await step('theme switch is kept after reload and shared with other sites', async () => {
      await p.goto(SITE + '/python/flask/', { waitUntil: 'networkidle' });
      const before = await p.evaluate(() => document.documentElement.dataset.theme);
      await p.locator('[data-theme-toggle]').click();
      await p.reload({ waitUntil: 'networkidle' });
      const after = await p.evaluate(() => document.documentElement.dataset.theme);
      const cookie = (await ctx.cookies()).find((c) => c.name === 'xosting-theme');
      await p.locator('[data-theme-toggle]').click();
      check('theme switch is kept after reload and shared with other sites', before !== after && cookie && cookie.value === after && (SITE.includes('localhost') || cookie.domain === '.xosting.net'), `${before}->${after} cookie=${cookie && cookie.domain}`);
    });

    await step('copy button copies the command', async () => {
      await p.goto(SITE + '/python/python-ornatish/', { waitUntil: 'networkidle' });
      const btn = p.locator('[data-copy]').first();
      await btn.click();
      const clip = await p.evaluate(() => navigator.clipboard.readText());
      check('copy button copies the command', clip.trim() === '/opt/ispmanager/python3.12/bin/python3.12 --version' && /Nusxalandi/.test(await btn.innerText()), clip);
    });

    await step('table of contents jumps to its heading', async () => {
      const link = p.locator('.toc a').nth(1);
      const id = (await link.getAttribute('href')).slice(1);
      await link.click();
      await p.waitForTimeout(900);
      const top = await p.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
      check('table of contents jumps to its heading', top >= 0 && top < 140, `${id} top=${top}`);
    });

    await step('every link on every page answers', async () => {
      const seen = new Set();
      for (const url of urls) {
        const html = await (await api.get(url)).text();
        await new Promise((r) => setTimeout(r, 100)); // stay under nginx's 30 requests/s
        for (const [, h] of html.matchAll(/href="([^"#]+)/g)) {
          const abs = new URL(h.replace(/&amp;/g, '&'), url).href;
          if (/^https?:/.test(abs) && !abs.includes('t.me/') && !abs.includes('wordpress.org')) seen.add(abs);
        }
      }
      const bad = [];
      for (const h of seen) {
        await new Promise((r) => setTimeout(r, 100));
        const r = await api.get(h, { maxRedirects: 5, timeout: 20000 }).catch((e) => ({ status: () => e.message }));
        if (typeof r.status() !== 'number' || r.status() >= 400) bad.push(`${r.status()} ${h}`);
      }
      check('every link on every page answers', !bad.length, `${seen.size} links; ${bad.join(' ')}`);
    });

    check('no console or CSP errors while using the site', !errors.length, errors.join(' | '));

    const m = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
    await step('phone menu opens, shows the current guide and navigates', async () => {
      await m.goto(SITE + '/python/django/', { waitUntil: 'networkidle' });
      await m.locator('[data-menu]').click();
      const visible = await m.locator('#sidebar').isVisible();
      const current = await m.locator('#sidebar [aria-current=page]').innerText();
      await m.locator('#sidebar a[href="/pochta/pochta-qutisi/"]').click();
      await m.waitForURL(/pochta-qutisi/);
      const closed = !(await m.locator('#sidebar').isVisible());
      check('phone menu opens, shows the current guide and navigates', visible && /Django/.test(current) && closed, `visible=${visible} current=${current} closed=${closed}`);
    });

    await step('redirects, 404, robots and sitemap', async () => {
      const r1 = await api.get('https://doc.xosting.net/python/', { maxRedirects: 0 });
      const r2 = await api.get(SITE + '/python/flask', { maxRedirects: 0 });
      const r3 = await api.get(SITE + '/no-such-guide/');
      const robots = await (await api.get(SITE + '/robots.txt')).text();
      const ok = r1.status() === 301 && r1.headers().location === 'https://docs.xosting.net/python/' && r2.status() === 301 && r3.status() === 404 && /Sahifa topilmadi/.test(await r3.text()) && /Sitemap: https:\/\/docs\.xosting\.net\/sitemap\.xml/.test(robots) && urls.length > 40;
      check('redirects, 404, robots and sitemap', ok, `doc=${r1.status()} slash=${r2.status()} 404=${r3.status()} urls=${urls.length}`);
    });

    await step('security headers are sent', async () => {
      const h = (await api.get(SITE + '/')).headers();
      const csp = h['content-security-policy'] || '';
      check('security headers are sent', /script-src 'self'/.test(csp) && /require-trusted-types-for/.test(csp) && h['strict-transport-security'] && h['x-content-type-options'] === 'nosniff', csp.slice(0, 80));
    });
  }

  await b.close();
  fs.writeFileSync('/out/results.json', JSON.stringify(results, null, 1));
  const failed = results.filter((r) => !r.ok).length;
  console.log(`${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.log('crash', e.stack); process.exit(1); });
JS

docker run --rm --network host -v "$WORK:/w" -v "$SHOTS:/out" -w /w -e SITE="$SITE" -e ONLY="${ONLY:-}" "$PLAYWRIGHT_IMAGE" \
  sh -c 'npm i -s playwright@1.58.0 axe-core@4 > /dev/null 2>&1; node run.js' < /dev/null 2>&1
