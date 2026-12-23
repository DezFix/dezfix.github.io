/* Data layer: merges assets/projects.js with live GitHub data.
 * Unauthenticated GitHub API allows 60 requests/hour per IP, so responses are kept in localStorage
 * for 30 minutes, and a stale copy is used when GitHub is unavailable or the limit is spent. */
(function () {
  var API = "https://api.github.com", TTL = 30 * 60 * 1000, PRE = "gh1:";
  var COLORS = { rust: "#dea584", kotlin: "#A97BFF", flutter: "#00B4AB", dart: "#00B4AB", python: "#3572A5", powershell: "#5391FE",
    javascript: "#f1e05a", typescript: "#3178c6", html: "#e34c26", css: "#663399", java: "#b07219", go: "#00ADD8", "c#": "#178600",
    "c++": "#f34b7d", c: "#888888", shell: "#89e051", swift: "#F05138", vue: "#41b883", svelte: "#ff3e00", lua: "#5a6fd6", php: "#4F5D95", ruby: "#cc342d" };
  var PLATFORMS = ["android", "windows", "browser", "linux", "macos"];
  var TOPICS = { android: "android", windows: "windows", linux: "linux", macos: "macos", browser: "browser",
    "browser-extension": "browser", "chrome-extension": "browser", "firefox-addon": "browser", "firefox-extension": "browser" };
  var FILES = [[/\.apk$/i, "android"], [/\.(exe|msi|msix)$/i, "windows"], [/\.(crx|xpi)$/i, "browser"],
    [/\.(appimage|deb|rpm|flatpak)$/i, "linux"], [/\.(dmg|pkg)$/i, "macos"]];

  function read(key) { try { return JSON.parse(localStorage.getItem(PRE + key)); } catch (e) { return null; } }
  function write(key, d) { try { localStorage.setItem(PRE + key, JSON.stringify({ at: Date.now(), d: d })); } catch (e) {} }

  /* Resolves to data, null when GitHub says 404, or undefined when nothing is known. */
  function get(path, accept, pick) {
    var hit = read(path);
    if (hit && Date.now() - hit.at < TTL) return Promise.resolve(hit.d);
    var stale = hit ? hit.d : undefined;
    return fetch(API + path, { headers: { Accept: accept } }).then(function (r) {
      if (r.status === 404) { write(path, null); return null; }
      if (!r.ok) return stale;
      return (/json/.test(accept) ? r.json() : r.text()).then(function (d) {
        d = pick ? pick(d) : d;
        write(path, d);
        return d;
      });
    }).catch(function () { return stale; });
  }

  function reposPath(owner) { return "/users/" + owner + "/repos?per_page=100&sort=pushed"; }
  function relPath(p) { return "/repos/" + p.id + "/releases/latest"; }
  function pickRepos(list) {
    return list.map(function (r) {
      return { name: r.name, desc: r.description, lang: r.language, topics: r.topics || [], pushed: r.pushed_at, stars: r.stargazers_count,
        license: r.license && r.license.spdx_id !== "NOASSERTION" ? r.license.spdx_id : null, site: r.homepage, avatar: r.owner.avatar_url };
    });
  }
  function pickRelease(r) {
    return { tag: r.tag_name, at: r.published_at, notes: r.body_html || "",
      files: r.assets.map(function (a) { return { name: a.name, url: a.browser_download_url, size: a.size }; }) };
  }

  var projects = window.SITE.projects.map(function (c) {
    if (typeof c === "string") c = { repo: c };
    var m = /^(?:https?:\/\/github\.com\/)?([^\/\s]+)\/([^\/\s?#]+)/i.exec(c.repo || "");
    if (!m) { console.warn("projects.js: не похоже на ссылку GitHub:", c.repo); return null; }
    var name = m[2].replace(/\.git$/i, "");
    return { cfg: c, owner: m[1], name: name, id: m[1] + "/" + name, url: "https://github.com/" + m[1] + "/" + name };
  }).filter(Boolean);

  function fill(p, repos, rel) {
    var c = p.cfg;
    var g = (repos || []).filter(function (r) { return r.name.toLowerCase() === p.name.toLowerCase(); })[0];
    p.missing = !!repos && !g;          /* deleted, private or a typo in the link */
    g = g || { topics: [] };
    p.title = c.title || g.name || p.name;
    p.page = c.page || "/p/?r=" + encodeURIComponent(p.id);
    p.repoDesc = g.desc || "";
    p.lang = (c.lang || g.lang || "").toLowerCase();
    p.color = COLORS[p.lang.split("/")[0]] || "#7a808b";
    p.release = rel || null;
    p.version = (rel && rel.tag) || c.version || "";
    p.topics = g.topics;
    p.pushed = g.pushed || "";
    p.stars = g.stars || 0;
    p.license = g.license || "";
    p.site = /^https?:\/\//i.test(g.site || "") ? g.site : "";
    p.icon = c.icon || g.avatar || "https://github.com/" + p.owner + ".png";
    var found = {};
    g.topics.forEach(function (t) { if (TOPICS[t]) found[TOPICS[t]] = 1; });
    ((rel && rel.files) || []).forEach(function (f) { FILES.forEach(function (x) { if (x[0].test(f.name)) found[x[1]] = 1; }); });
    p.platforms = c.platforms || PLATFORMS.filter(function (x) { return found[x]; });
    p.platformText = c.platformText || p.platforms.join(" · ");
  }

  function visible() {
    return projects.filter(function (p) { return !p.missing; })
      .sort(function (a, b) { return a.pushed < b.pushed ? 1 : a.pushed > b.pushed ? -1 : 0; });
  }

  /* cached data first, so the page is never empty */
  projects.forEach(function (p) { fill(p, (read(reposPath(p.owner)) || {}).d, (read(relPath(p)) || {}).d); });

  function load(p) {
    return Promise.all([
      get(reposPath(p.owner), "application/vnd.github+json", pickRepos),
      get(relPath(p), "application/vnd.github.html+json", pickRelease)
    ]).then(function (r) {
      fill(p, r[0], r[1]);
      if (p.missing) console.warn("projects.js: репозиторий не найден среди публичных:", p.id);
      return p;
    });
  }

  window.GH = {
    PLATFORMS: PLATFORMS,
    projects: visible,
    find: function (key) {
      key = String(key || "").toLowerCase();
      return projects.filter(function (p) { return p.id.toLowerCase() === key || p.name.toLowerCase() === key; })[0];
    },
    load: load,
    loadAll: function () {
      /* one repo-list request per owner, then releases */
      var owners = {};
      projects.forEach(function (p) { owners[p.owner] = 1; });
      return Promise.all(Object.keys(owners).map(function (o) { return get(reposPath(o), "application/vnd.github+json", pickRepos); }))
        .then(function () { return Promise.all(projects.map(load)); });
    },
    readme: function (p, file) {
      return get("/repos/" + p.id + (file ? "/contents/" + file : "/readme"), "application/vnd.github.html");
    },
    /* text from config: a plain string or { ru, uk, en } */
    text: function (v) {
      if (!v || typeof v === "string") return v || "";
      return v[window.SiteLang] || v.ru || v.en || v.uk || "";
    },
    desc: function (p) { return window.GH.text(p.cfg.desc) || p.repoDesc; },
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; });
    }
  };
})();
