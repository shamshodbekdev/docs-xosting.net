# docs.xosting.net

Customer guides for [xosting.net](https://xosting.net), in Uzbek: hosting, payments, domains and SSL, sites and PHP, Python, Node.js, databases, mail, terminal/SSH/cron, security and backups. Anyone can read them without signing in.

Live: **https://docs.xosting.net** (`doc.xosting.net` redirects there).

## How it is built

The Markdown files in `content/` are turned into plain static HTML by `build.mjs`. There is no framework, and the only dependency is `marked`.

```
content/
  05-python/                 one folder per section; the number sets the order, the rest is the URL
    _section.json            {"title", "description", "icon"}
    01-python-ornatish.md    front matter (title, description) + Markdown -> /python/python-ornatish/
assets/                      style.css, app.js (search, theme, menu, copy), theme.js, logo, icons
build.mjs                    content -> dist/ (pages, section pages, search-index.json, sitemap, 404)
deploy.sh                    build in node:22-alpine and publish to /var/www/docs-xosting
tests/e2e.sh                 browser test of the live site (Playwright + axe-core)
```

The build adds a few things on top of Markdown:

* **Callouts**: `:::tip Title`, `:::note` and `:::warning`, each closed with `:::`.
* **Live tables**: `{{plans}}` and `{{tlds}}` are filled from the billing API (`/api/v1/billing/plans`, `/api/v1/domains/tlds`). The prices in the guides therefore always match what customers pay.
* **Checks** that stop the build:
  * a page without a title or description;
  * a `#` heading inside a page (the title is the page's only h1);
  * an unknown `{{placeholder}}`;
  * an internal link to a page or heading that does not exist.
* Heading anchors and a per-page table of contents. Code blocks get copy buttons. External links open in a new tab.

## Writing a guide

1. Add `content/<NN-section>/<NN-slug>.md`:

   ```markdown
   ---
   title: Sarlavha
   description: Bir jumlada nima haqida.
   ---
   Matn...

   ## Bo'lim
   ```

2. Link other guides by their URL, for example `[Python sayt](/python/python-sayt/)`. To link a heading, add its anchor: apostrophes are dropped and spaces become `-`, so `## Hisob-fakturani to'lash` becomes `#hisob-fakturani-tolash`.
3. Check every command and every screen name on the server, with a test hosting account, before you publish.

## Deploying (on the server)

```bash
./deploy.sh                  # or, from xosting-backend: deploy/xostingctl docs-site
OUT=/tmp/docs ./deploy.sh    # build only
```

nginx (`deploy/nginx/xosting-docs.conf.inc` in xosting-backend) serves `/var/www/docs-xosting` as static files only. It sends a strict CSP: own scripts and styles, `connect-src 'self'` for the search index, and Trusted Types enforced, so `app.js` never uses `innerHTML`. A URL without a trailing slash gets a 301 redirect to the one with it. The 404 page is `404.html`.

## Testing

```bash
SHOTS=/tmp/docs-shots tests/e2e.sh          # ONLY=look or ONLY=use runs one half
```

**`look`** loads every page in the dark and light themes at 1440 px, and the section pages plus a sample of guides at 390 px. On each one it checks:

* axe-core WCAG 2 AA, colour contrast included;
* console and CSP errors;
* failed requests;
* horizontal overflow;
* broken images;
* exactly one h1.

**`use`** checks:

* search: by mouse, the `/` key, arrow keys with Enter, spellings without the apostrophe, synonyms, no results, and `?q=` links;
* the theme switch, which is kept after a reload and shared with the other xosting.net sites through the `xosting-theme` cookie;
* the copy buttons;
* the table of contents;
* the phone menu;
* that every link answers;
* the redirects, the 404 page, `robots.txt` and `sitemap.xml`;
* the security headers.

Last run (2026-12-04):

| Check | Result |
|---|---|
| Desktop, dark and light | 48 + 48 pages clean |
| Phone, dark and light | 19 + 19 pages clean |
| Functional checks | 17/17 |
