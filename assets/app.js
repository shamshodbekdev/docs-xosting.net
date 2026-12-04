// docs.xosting.net: search, theme switch, phone menu, copy buttons, active heading.
// No innerHTML anywhere (the CSP enforces Trusted Types): every node is built with the DOM API.
(function () {
  "use strict";
  var doc = document;
  var root = doc.documentElement;

  // ---------------------------------------------------------------- theme
  function paintTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f7f7f8" : "#080b12");
  }
  /** Only an explicit choice is saved: the default (light) never overrides the other sites. */
  function setTheme(next) {
    paintTheme(next);
    var shared = /(^|\.)xosting\.net$/.test(location.hostname) ? "; domain=.xosting.net" : "";
    doc.cookie = "xosting-theme=" + next + "; path=/; max-age=31536000; samesite=lax" + shared + (location.protocol === "https:" ? "; secure" : "");
  }
  paintTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
  doc.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
    var sync = function () {
      var light = root.getAttribute("data-theme") === "light";
      b.setAttribute("aria-pressed", String(light));
      b.setAttribute("aria-label", light ? "Qorong'i mavzuga o'tish" : "Yorug' mavzuga o'tish");
    };
    sync();
    b.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light");
      sync();
    });
  });

  // ---------------------------------------------------------------- phone menu
  var menuBtn = doc.querySelector("[data-menu]");
  var sidebar = doc.getElementById("sidebar");
  function setMenu(open) {
    if (!menuBtn) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    doc.body.classList.toggle("menu-open", open);
    if (open) {
      var current = sidebar.querySelector('[aria-current="page"]') || sidebar.querySelector("a");
      if (current) current.focus();
    }
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    sidebar.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }

  // ---------------------------------------------------------------- copy buttons
  doc.querySelectorAll("[data-copy]").forEach(function (btn) {
    if (!navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var code = btn.closest("figure").querySelector("code").textContent;
      navigator.clipboard.writeText(code).then(
        function () {
          btn.textContent = "Nusxalandi ✓";
          btn.classList.add("done");
          setTimeout(function () {
            btn.textContent = "Nusxalash";
            btn.classList.remove("done");
          }, 1800);
        },
        function () {
          btn.textContent = "Nusxalab bo'lmadi";
        },
      );
    });
  });

  // ---------------------------------------------------------------- table of contents
  var tocLinks = doc.querySelectorAll(".toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    tocLinks.forEach(function (a) {
      byId[a.getAttribute("href").slice(1)] = a;
    });
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (a) {
            a.removeAttribute("aria-current");
          });
          var link = byId[entry.target.id];
          if (link) link.setAttribute("aria-current", "location");
        });
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    Object.keys(byId).forEach(function (id) {
      var el = doc.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // ---------------------------------------------------------------- search
  var dialog = doc.querySelector("[data-search-dialog]");
  var input = doc.querySelector("[data-search-input]");
  var list = doc.querySelector("[data-search-results]");
  var empty = doc.querySelector("[data-search-empty]");
  var index = null;
  var loading = null;
  var results = [];
  var active = -1;
  var opener = null;

  /** lower case, one apostrophe-free spelling: o'zbek = o‘zbek = ozbek */
  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/[ʻʼ'‘’`]/g, "")
      .replace(/ё/g, "е");
  }
  function load() {
    if (index) return Promise.resolve(index);
    if (!loading) {
      loading = fetch("/search-index.json")
        .then(function (r) {
          return r.json();
        })
        .then(function (data) {
          index = data.map(function (p) {
            return {
              p: p,
              t: norm(p.t),
              h: norm(p.h.map(function (h) { return h[1]; }).join(" ")),
              d: norm(p.d + " " + p.s),
              x: norm(p.x),
            };
          });
          return index;
        });
    }
    return loading;
  }
  // a few everyday words people type -> what the guides call it
  var SYNONYMS = { parol: "parol password", pochta: "pochta email mail", email: "pochta email", bot: "bot telegram", ssl: "ssl https sertifikat", https: "ssl https sertifikat", baza: "baza mysql postgresql", tolov: "tolov balans hisob-faktura", pul: "tolov balans pul", ftp: "ftp fayl", ssh: "ssh terminal kalit", terminal: "terminal shell ssh", django: "django python", flask: "flask python", pip: "pip python", wordpress: "wordpress", cron: "cron rejalashtiruvchi", nodejs: "node nodejs", node: "node nodejs" };

  function scoreWord(item, w) {
    var s = 0;
    var at = item.t.indexOf(w);
    if (at !== -1) s += at === 0 ? 14 : 10;
    if (item.h.indexOf(w) !== -1) s += 5;
    if (item.d.indexOf(w) !== -1) s += 3;
    if (item.x.indexOf(w) !== -1) s += 1 + Math.min(4, item.x.split(w).length - 2);
    return s;
  }

  function search(q) {
    var terms = norm(q).split(/[\s,.;:!?]+/).filter(Boolean);
    if (!terms.length) return [];
    var out = [];
    index.forEach(function (item) {
      var score = 0;
      for (var i = 0; i < terms.length; i++) {
        var term = terms[i];
        // the word itself counts in full; a synonym only helps when the word is not there
        var best = scoreWord(item, term);
        if (!best && SYNONYMS[term]) {
          SYNONYMS[term].split(" ").forEach(function (w) {
            if (w !== term) best = Math.max(best, Math.round(scoreWord(item, w) * 0.6));
          });
        }
        if (!best) return; // every word must match somewhere
        score += best;
      }
      out.push({ item: item, score: score });
    });
    out.sort(function (a, b) {
      return b.score - a.score;
    });
    return out.slice(0, 8).map(function (r) {
      return { page: r.item.p, terms: terms, heading: headingFor(r.item.p, terms) };
    });
  }
  function headingFor(p, terms) {
    for (var i = 0; i < p.h.length; i++) {
      var h = norm(p.h[i][1]);
      if (terms.every(function (t) { return h.indexOf(t) !== -1; })) return p.h[i];
    }
    return null;
  }
  function snippet(p, terms) {
    var text = p.x;
    var low = norm(text);
    var at = -1;
    for (var i = 0; i < terms.length && at === -1; i++) at = low.indexOf(terms[i]);
    if (at === -1) return p.d;
    var start = Math.max(0, at - 50);
    return (start ? "…" : "") + text.slice(start, start + 150).trim() + "…";
  }
  function render() {
    while (list.firstChild) list.removeChild(list.firstChild);
    results.forEach(function (r, i) {
      var li = doc.createElement("li");
      li.setAttribute("role", "option");
      li.id = "sr-" + i;
      li.setAttribute("aria-selected", String(i === active));
      var a = doc.createElement("a");
      a.href = r.page.u + (r.heading ? "#" + r.heading[0] : "");
      a.tabIndex = -1;
      var meta = doc.createElement("span");
      meta.className = "sr-section";
      meta.textContent = r.page.s + (r.heading ? " › " + r.heading[1] : "");
      var title = doc.createElement("strong");
      title.textContent = r.page.t;
      var text = doc.createElement("span");
      text.className = "sr-text";
      text.textContent = snippet(r.page, r.terms);
      a.appendChild(meta);
      a.appendChild(title);
      a.appendChild(text);
      li.appendChild(a);
      li.addEventListener("mousemove", function () {
        if (active !== i) {
          active = i;
          mark();
        }
      });
      list.appendChild(li);
    });
    empty.hidden = !(input.value.trim() && !results.length);
    mark();
  }
  function mark() {
    Array.prototype.forEach.call(list.children, function (li, i) {
      li.setAttribute("aria-selected", String(i === active));
      if (i === active) li.scrollIntoView({ block: "nearest" });
    });
    if (active >= 0) input.setAttribute("aria-activedescendant", "sr-" + active);
    else input.removeAttribute("aria-activedescendant");
  }
  function update() {
    var q = input.value;
    load().then(function () {
      if (q !== input.value) return;
      results = search(q);
      active = results.length ? 0 : -1;
      render();
    });
  }
  function openSearch(e) {
    opener = e && e.currentTarget ? e.currentTarget : doc.activeElement;
    dialog.hidden = false;
    doc.body.classList.add("search-open");
    input.focus();
    input.select();
    load();
  }
  function closeSearch() {
    dialog.hidden = true;
    doc.body.classList.remove("search-open");
    if (opener && opener.focus) opener.focus();
  }
  if (dialog) {
    doc.querySelectorAll("[data-search-open]").forEach(function (b) {
      b.addEventListener("click", openSearch);
    });
    doc.querySelector("[data-search-close]").addEventListener("click", closeSearch);
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeSearch();
    });
    input.addEventListener("input", update);
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!results.length) return;
        active = (active + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
        mark();
      } else if (e.key === "Enter" && active >= 0) {
        e.preventDefault();
        location.href = list.children[active].querySelector("a").href;
      }
    });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSearch();
      } else if (e.key === "Tab") {
        // keep focus inside the dialog
        e.preventDefault();
        input.focus();
      }
    });
    doc.addEventListener("keydown", function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(doc.activeElement.tagName);
      if (!dialog.hidden) return;
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape" && doc.body.classList.contains("menu-open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    // ?q=... opens the search with the words filled in (links from elsewhere)
    var q = new URLSearchParams(location.search).get("q");
    if (q) {
      input.value = q;
      openSearch();
      update();
    }
  }
})();
