/* Home page: featured cards, project list, filters and counters. */
(function () {
  var filter = "all";
  function $(id) { return document.getElementById(id); }

  function card(p) {
    var G = window.GH, e = G.esc, t = window.Site.t, c = p.cfg;
    var isImg = /^(https?:|\/)/.test(p.icon);
    var flags = c.flags || p.topics.slice(0, 5);
    var act = c.action ? { href: c.action.href, text: G.text(c.action.text) }
      : p.release ? { href: p.url + "/releases/latest", text: t("c.dl") } : null;
    return '<div class="win feat"><div class="bar"><i></i><i></i><i></i><span>' + e(p.title.toLowerCase()) +
      (p.platforms.length ? " — " + e(p.platforms.join(" · ")) : "") + '</span></div><div class="body">' +
      (isImg ? '<img src="' + e(p.icon) + '" alt="' + e(p.title) + '">' : '<span class="ico">' + e(p.icon) + "</span>") +
      "<div><h3>" + e(p.title) + (p.version ? ' <span class="badge">' + e(p.version) + "</span>" : "") + "</h3><p>" +
      e(G.text(c.lead) || G.desc(p)) + '</p><div class="flags">' +
      flags.map(function (f) { return "<span>" + e(f) + "</span>"; }).join("") + '</div></div><div class="acts">' +
      (act ? '<a class="btn pri" href="' + e(act.href) + '">' + e(act.text) + "</a>" : "") +
      '<a class="btn" href="' + e(p.page) + '">cd /' + e(p.title.toLowerCase()) + " →</a></div></div></div>";
  }

  function row(p, i) {
    var e = window.GH.esc;
    return '<div class="row"><span class="idx">' + ("0" + (i + 1)).slice(-2) + '</span><span class="name"><a href="' + e(p.page) + '">' +
      e(p.title) + '</a></span><span class="desc">' + (p.platformText ? '<span class="plat">' + e(p.platformText) + "</span>" : "") +
      "<span>" + e(window.GH.desc(p)) + '</span></span><span class="lng" style="--lc:' + p.color + '">' + e(p.lang || "—") +
      '</span><span class="ver' + (p.release ? "" : " na") + '">' + e(p.version || "—") + '</span><span class="arrow">→</span></div>';
  }

  function render() {
    var all = window.GH.projects();
    var plats = window.GH.PLATFORMS.filter(function (x) { return all.some(function (p) { return p.platforms.indexOf(x) >= 0; }); });
    if (plats.indexOf(filter) < 0) filter = "all";
    var shown = all.filter(function (p) { return filter === "all" || p.platforms.indexOf(filter) >= 0; });

    var feat = (window.SITE.featured || []).map(window.GH.find).filter(function (p) { return p && !p.missing; });
    $("featured").innerHTML = feat.map(card).join("");
    $("featured-sec").hidden = !feat.length;
    $("featured-path").textContent = feat.map(function (p) { return "~/" + p.title.toLowerCase(); }).join(" · ");

    $("list").innerHTML = shown.map(row).join("");
    $("count").textContent = shown.length;
    $("total").textContent = all.length;
    $("platforms").textContent = plats.join(" · ");
    var langs = [];
    all.forEach(function (p) { var l = p.lang.split("/")[0]; if (l && langs.indexOf(l) < 0) langs.push(l); });
    $("stack").textContent = langs.join(" · ");

    var box = $("filters"), focus = box.contains(document.activeElement) && document.activeElement.dataset.f;
    box.innerHTML = ["all"].concat(plats).map(function (x) {
      return '<button data-f="' + x + '" aria-pressed="' + (x === filter) + '"' + (x === filter ? ' class="on"' : "") + ">--" + x + "</button>";
    }).join("");
    if (focus) { var b = box.querySelector('[data-f="' + focus + '"]'); if (b) b.focus(); }
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("filters").addEventListener("click", function (ev) {
      if (ev.target.dataset.f) { filter = ev.target.dataset.f; render(); }
    });
    document.addEventListener("site:lang", render);
    render();
    window.GH.loadAll().then(render);
  });
})();
