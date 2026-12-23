/* dezfix.github.io — shared script: i18n (ru/uk/en), live release tags, gallery, copy buttons.
 *
 * i18n: page text is written in Russian right in the HTML. Elements with data-i18n="key" (text) or
 * data-i18n-html="key" (markup) are translated from window.T = { uk: {...}, en: {...} } set by the page,
 * plus the common strings below. The Russian original is captured from the DOM, so it is not duplicated.
 * The language is stored under the same key as /i18n.js ("hanten-lang"), so /manga/ follows the choice.
 */
(function () {
  var KEY = "hanten-lang";
  var COMMON = {
    uk: {
      "c.projects": "./проєкти", "c.support": "./підтримати", "c.all": "← усі проєкти",
      "c.sup.title": "Усе робить одна людина у вільний час.",
      "c.sup.text": "Якщо щось знадобилося — можна закинути на каву.",
      "c.foot": "open source · без реклами · без телеметрії",
      "c.dl": "↓ завантажити", "c.src": "вихідний код", "c.rel": "усі релізи", "c.issues": "повідомити про баг",
      "c.shots": "скриншоти", "c.feat": "можливості", "c.install": "встановлення", "c.hint": "← гортайте, клік — збільшити →",
      "c.other": "інші проєкти", "c.copy": "копіювати", "c.copied": "скопійовано",
      "c.files": "файли", "c.new": "що нового", "c.upd": "оновлено", "c.nopro": "Такого проєкту на сайті немає.",
      "c.noreadme": "README у репозиторії немає.", "c.ghdown": "GitHub зараз не відповідає. Відкрийте репозиторій за посиланням вище."
    },
    en: {
      "c.projects": "./projects", "c.support": "./support", "c.all": "← all projects",
      "c.sup.title": "Everything is made by one person in their spare time.",
      "c.sup.text": "If something here helped you, you can buy me a coffee.",
      "c.foot": "open source · no ads · no telemetry",
      "c.dl": "↓ download", "c.src": "source code", "c.rel": "all releases", "c.issues": "report a bug",
      "c.shots": "screenshots", "c.feat": "features", "c.install": "install", "c.hint": "← scroll, click to zoom →",
      "c.other": "other projects", "c.copy": "copy", "c.copied": "copied",
      "c.files": "files", "c.new": "what's new", "c.upd": "updated", "c.nopro": "There is no such project on this site.",
      "c.noreadme": "This repository has no README.", "c.ghdown": "GitHub is not responding right now. Use the repository link above."
    },
    ru: { "c.copy": "копировать", "c.copied": "скопировано",
      "c.dl": "↓ скачать", "c.issues": "сообщить о баге", "c.upd": "обновлено",
      "c.noreadme": "README в репозитории нет.", "c.ghdown": "GitHub сейчас не отвечает. Откройте репозиторий по ссылке выше." }
  };

  var RU = {};
  function grab() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) { RU[el.dataset.i18n] = el.textContent; });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) { RU[el.dataset.i18nHtml] = el.innerHTML; });
  }
  function lang() {
    var s = null;
    try { s = localStorage.getItem(KEY); } catch (e) {}
    if (s === "ru" || s === "uk" || s === "en") return s;
    var n = (navigator.language || "en").toLowerCase();
    if (n.indexOf("uk") === 0) return "uk";
    if (n.indexOf("ru") === 0 || n.indexOf("be") === 0 || n.indexOf("kk") === 0) return "ru";
    return "en";
  }
  function t(l, k) {
    var page = (window.T || {})[l] || {}, com = COMMON[l] || {};
    if (k in page) return page[k];
    if (k in com) return com[k];
    return l === "ru" ? RU[k] : (t("ru", k));
  }
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = l === "ru" ? RU[el.dataset.i18n] : t(l, el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var v = l === "ru" ? RU[el.dataset.i18nHtml] : t(l, el.dataset.i18nHtml);
      if (typeof v === "string") el.innerHTML = v;
    });
    var title = (window.T || {})[l] && window.T[l].title;
    if (title) document.title = title; else if (l === "ru" && RU.__title) document.title = RU.__title;
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === l); });
    window.SiteLang = l;
    document.dispatchEvent(new Event("site:lang"));
  }
  function set(l) { try { localStorage.setItem(KEY, l); } catch (e) {} apply(l); }
  window.Site = { set: set, lang: lang, t: function (k) { return t(window.SiteLang || "ru", k); } };

  /* live release tags: <span data-rel="Owner/Repo">v1.0</span> keeps the fallback text on failure */
  function releases() {
    var els = document.querySelectorAll("[data-rel]");
    if (!els.length || !window.fetch) return;
    var cache = {};
    try { cache = JSON.parse(sessionStorage.getItem("rel-cache") || "{}"); } catch (e) {}
    var repos = {};
    els.forEach(function (el) { repos[el.dataset.rel] = true; });
    Object.keys(repos).forEach(function (repo) {
      function fill(tag) {
        if (!tag) return;
        document.querySelectorAll('[data-rel="' + repo + '"]').forEach(function (el) { el.textContent = tag; el.classList.remove("na"); });
      }
      if (cache[repo]) { fill(cache[repo]); return; }
      fetch("https://api.github.com/repos/" + repo + "/releases/latest")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d || !d.tag_name) return;
          cache[repo] = d.tag_name;
          try { sessionStorage.setItem("rel-cache", JSON.stringify(cache)); } catch (e) {}
          fill(d.tag_name);
        })
        .catch(function () {});
    });
  }

  /* screenshot lightbox */
  function gallery() {
    var imgs = document.querySelectorAll(".shots img");
    if (!imgs.length) return;
    var box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = "<img alt=''>";
    document.body.appendChild(box);
    imgs.forEach(function (img) {
      img.loading = "lazy";
      img.addEventListener("click", function () { box.firstChild.src = img.src; box.classList.add("on"); });
    });
    box.addEventListener("click", function () { box.classList.remove("on"); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.classList.remove("on"); });
  }

  /* copy buttons on .term[data-copy] */
  function copies() {
    document.querySelectorAll(".term[data-copy]").forEach(function (pre) {
      var b = document.createElement("button");
      b.className = "copy";
      b.textContent = window.Site.t("c.copy");
      b.addEventListener("click", function () {
        navigator.clipboard && navigator.clipboard.writeText(pre.dataset.copy).then(function () {
          b.textContent = window.Site.t("c.copied");
          setTimeout(function () { b.textContent = window.Site.t("c.copy"); }, 1400);
        });
      });
      pre.appendChild(b);
    });
  }

  /* reveal on scroll */
  function reveal() {
    var els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("vis"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    grab();
    RU.__title = document.title;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { set(b.dataset.lang); });
    });
    apply(lang());
    releases(); gallery(); copies(); reveal();
  });
})();
