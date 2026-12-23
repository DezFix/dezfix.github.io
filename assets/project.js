/* Automatic project page: /p/?r=Owner/Repo. Only repositories listed in projects.js are shown. */
(function () {
  function $(id) { return document.getElementById(id); }
  var p, readmeRun = 0;

  /* GitHub already sanitizes this HTML; here relative links are resolved and leftovers dropped. */
  function clean(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    doc.querySelectorAll("script,style,iframe,object,embed,form,link,meta,base,svg.octicon").forEach(function (x) { x.remove(); });
    var holder = doc.querySelector("[data-path]"), base = "https://x.invalid/" + (holder ? holder.dataset.path : "");
    function abs(v, img) {
      if (/^(https?:|mailto:)/i.test(v)) return v;
      if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return "";
      var u = new URL(v, base), path = u.pathname + u.search;
      return img ? "https://raw.githubusercontent.com/" + p.id + "/HEAD" + path : p.url + "/blob/HEAD" + path + u.hash;
    }
    doc.querySelectorAll("*").forEach(function (el) {
      Array.from(el.attributes).forEach(function (a) { if (/^on/i.test(a.name)) el.removeAttribute(a.name); });
    });
    doc.querySelectorAll("[src]").forEach(function (el) {
      el.setAttribute("src", abs(el.getAttribute("src"), true));
      if (el.tagName === "IMG") el.loading = "lazy";
    });
    doc.querySelectorAll("source[srcset]").forEach(function (el) {
      var s = el.getAttribute("srcset").trim();
      if (!/[\s,]/.test(s)) el.setAttribute("srcset", abs(s, true));
    });
    doc.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h.charAt(0) === "#") a.setAttribute("href", "#user-content-" + h.slice(1).replace(/^user-content-/, ""));
      else a.setAttribute("href", abs(h, /\.(png|jpe?g|gif|webp|svg)$/i.test(h)));
    });
    var art = doc.querySelector("article") || doc.body;
    return art.innerHTML;
  }

  function size(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
  function date(s) { return s ? new Date(s).toLocaleDateString(window.SiteLang) : ""; }

  function head() {
    var G = window.GH, t = window.Site.t, desc = G.desc(p), rel = p.release;
    document.title = p.title + " — dezfix";
    document.querySelector('meta[name="description"]').content = desc;
    $("crumb").textContent = "/ " + p.title.toLowerCase();
    $("path").textContent = "~/projects/" + p.title.toLowerCase();
    $("name").textContent = p.title;
    $("ver").textContent = p.version;
    $("ver").hidden = !p.version;
    $("meta").textContent = [p.platformText, p.lang, p.license, p.stars ? "★ " + p.stars : "", p.pushed ? t("c.upd") + " " + date(p.pushed) : ""]
      .filter(Boolean).join(" · ");
    $("desc").textContent = desc;
    $("flags").innerHTML = (p.cfg.flags || p.topics).map(function (f) { return "<span>" + G.esc(f) + "</span>"; }).join("");
    $("acts").innerHTML =
      (rel ? '<a class="btn pri" href="' + G.esc(rel.files.length ? "#files" : p.url + "/releases/latest") + '">' + G.esc(t("c.dl")) + "</a>" : "") +
      '<a class="btn" href="' + G.esc(p.url) + '">github</a>' +
      (p.site ? '<a class="btn" href="' + G.esc(p.site) + '">' + G.esc(p.site.replace(/^https?:\/\/|\/$/g, "")) + "</a>" : "") +
      '<a class="btn" href="' + G.esc(p.url) + '/issues">' + G.esc(t("c.issues")) + "</a>";
    $("gh").href = $("gh2").href = p.url;

    $("files").hidden = !rel;
    if (rel) {
      $("files-list").innerHTML = rel.files.map(function (f) {
        return '<tr><td><a href="' + G.esc(f.url) + '">' + G.esc(f.name) + "</a></td><td>" + size(f.size) + "</td></tr>";
      }).join("");
      $("rel-tag").textContent = rel.tag + " · " + date(rel.at);
      $("notes").innerHTML = rel.notes ? clean(rel.notes) : "";
      $("notes-box").hidden = !rel.notes;
    }
  }

  /* README in the visitor's language when the main one links to README.<lang>.md */
  function readme() {
    var run = ++readmeRun, l = window.SiteLang;
    window.GH.readme(p).then(function (main) {
      var re = new RegExp('href="(?:\\./)?(README[._-]' + (l === "uk" ? "(?:uk|ua)" : l) + '\\.md)"', "i");
      var m = main && re.exec(main);
      return m ? window.GH.readme(p, m[1]).then(function (loc) { return loc || main; }) : main;
    }).then(function (html) {
      if (run !== readmeRun) return;
      if (html) $("readme").innerHTML = clean(html);
      else $("readme").textContent = window.Site.t(html === null ? "c.noreadme" : "c.ghdown");
    });
  }

  function missing() { $("project").hidden = true; $("missing").hidden = false; }

  document.addEventListener("DOMContentLoaded", function () {
    p = window.GH.find(new URLSearchParams(location.search).get("r"));
    if (!p) return missing();
    if (p.cfg.page) return location.replace(p.cfg.page);
    function all() { head(); readme(); }
    document.addEventListener("site:lang", all);
    head();
    window.GH.load(p).then(function () { if (p.missing) missing(); else all(); });
  });
})();
