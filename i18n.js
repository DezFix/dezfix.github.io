/* Hanten site i18n: RU/UK/EN dictionary + toggle. */
(function () {
  var DICT = {
    ru: {
      "hero.tag": "Манга, манхва и ранобэ в одном приложении. Русские и украинские источники из коробки.",
      "badge.new": "Новый интерфейс",
      "badge.sources": "130+ источников",
      "badge.noads": "без рекламы",
      "badge.oss": "open source",
      "btn.dl": "Скачать APK",
      "btn.whatsnew": "Что нового",
      "feat.title": "Что умеет",
      "feat.lead": "Всё, что нужно для чтения, — без аккаунта и подписок.",
      "f1t": "«Сегодня»",
      "f1d": "Продолжить с того места, где остановились, новые главы и недавнее — на одном экране.",
      "f2t": "Библиотека с папками",
      "f2d": "Цветные папки, фильтры «Читаю», «Не начато», «Дочитано», прогресс на каждой обложке.",
      "f3t": "Скоро выйдет",
      "f3d": "Примерная дата следующей главы по прошлым выходам и уведомления о новых главах.",
      "f4t": "Профиль и достижения",
      "f4d": "Уровень за чтение, титулы, рамки аватара, достижения и статистика.",
      "f5t": "Ранобэ и озвучка",
      "f5d": "Удобная читалка ранобэ с темами и озвучка текста в фоне. Главы доступны офлайн.",
      "f6t": "Переезд без потерь",
      "f6d": "Восстановление бэкапов Mihon, Tachiyomi, Kotatsu и Futon: библиотека, история и трекеры.",
      "start.title": "Как начать",
      "start.lead": "Три шага — и можно читать.",
      "start.1a": "Скачайте APK из",
      "start.1b": "релизов",
      "start.1c": "и разрешите установку из неизвестных источников.",
      "start.2": "Первый запуск спросит, что вы читаете, и включит подходящие источники.",
      "start.3": "Есть бэкап Mihon, Tachiyomi или Kotatsu? Восстановите его — библиотека и история переедут.",
      "donate.title": "Поддержать проект",
      "donate.text": "Hanten бесплатен и без рекламы, его делает один человек. Если приложение радует — угостите разработчика кофе.",
      "donate.btn": "Поддержать на Ko-fi",
      "ack": "Hanten — форк Kotatsu и Futon. Спасибо их разработчикам, а также Mihon/Tachiyomi, keiyoushi и переводчикам.",
      "sources": "Исходники:",
      "app": "приложение",
      "parsers": "парсеры",
      "m.open": "Открыть в приложении",
      "m.source": "Читать на сайте источника",
      "m.dl": "Скачать Hanten",
      "m.kofi": "☕ Поддержать на Ko-fi",
      "m.noapp.pre": "Нет приложения? Поставьте APK с",
      "m.noapp.post": "— ссылка откроется автоматически.",
      "m.fallback": "Открыть мангу в Hanten",
      "m.src": "Источник:"
    },
    uk: {
      "hero.tag": "Манга, манхва та ранобе в одному застосунку. Українські та російські джерела одразу.",
      "badge.new": "Новий інтерфейс",
      "badge.sources": "130+ джерел",
      "badge.noads": "без реклами",
      "badge.oss": "open source",
      "btn.dl": "Завантажити APK",
      "btn.whatsnew": "Що нового",
      "feat.title": "Що вміє",
      "feat.lead": "Усе потрібне для читання — без акаунта й підписок.",
      "f1t": "«Сьогодні»",
      "f1d": "Продовжити з того місця, де зупинилися, нові розділи та нещодавнє — на одному екрані.",
      "f2t": "Бібліотека з теками",
      "f2d": "Кольорові теки, фільтри «Читаю», «Не почато», «Дочитано», прогрес на кожній обкладинці.",
      "f3t": "Незабаром вийде",
      "f3d": "Приблизна дата наступного розділу за попередніми виходами та сповіщення про нові розділи.",
      "f4t": "Профіль і досягнення",
      "f4d": "Рівень за читання, титули, рамки аватара, досягнення та статистика.",
      "f5t": "Ранобе та озвучення",
      "f5d": "Зручна читалка ранобе з темами й озвучення тексту у фоні. Розділи доступні офлайн.",
      "f6t": "Переїзд без втрат",
      "f6d": "Відновлення бекапів Mihon, Tachiyomi, Kotatsu та Futon: бібліотека, історія й трекери.",
      "start.title": "Як почати",
      "start.lead": "Три кроки — і можна читати.",
      "start.1a": "Завантажте APK з",
      "start.1b": "релізів",
      "start.1c": "і дозвольте встановлення з невідомих джерел.",
      "start.2": "Перший запуск запитає, що ви читаєте, і ввімкне потрібні джерела.",
      "start.3": "Маєте бекап Mihon, Tachiyomi чи Kotatsu? Відновіть його — бібліотека та історія переїдуть.",
      "donate.title": "Підтримати проєкт",
      "donate.text": "Hanten безкоштовний і без реклами, його робить одна людина. Якщо застосунок тішить — пригостіть розробника кавою.",
      "donate.btn": "Підтримати на Ko-fi",
      "ack": "Hanten — форк Kotatsu та Futon. Дякуємо їхнім розробникам, а також Mihon/Tachiyomi, keiyoushi та перекладачам.",
      "sources": "Вихідний код:",
      "app": "застосунок",
      "parsers": "парсери",
      "m.open": "Відкрити в застосунку",
      "m.source": "Читати на сайті джерела",
      "m.dl": "Завантажити Hanten",
      "m.kofi": "☕ Підтримати на Ko-fi",
      "m.noapp.pre": "Немає застосунку? Встановіть APK з",
      "m.noapp.post": "— посилання відкриється автоматично.",
      "m.fallback": "Відкрити мангу в Hanten",
      "m.src": "Джерело:"
    },
    en: {
      "hero.tag": "Manga, manhwa and light novels in one app. Russian and Ukrainian sources out of the box.",
      "badge.new": "New interface",
      "badge.sources": "130+ sources",
      "badge.noads": "no ads",
      "badge.oss": "open source",
      "btn.dl": "Download APK",
      "btn.whatsnew": "What's new",
      "feat.title": "Features",
      "feat.lead": "Everything you need to read — no account, no subscriptions.",
      "f1t": "Today",
      "f1d": "Continue where you left off, new chapters and recent reads on one screen.",
      "f2t": "Library with folders",
      "f2d": "Colored folders, Reading / Not started / Finished filters, progress on every cover.",
      "f3t": "Coming soon",
      "f3d": "An estimated date of the next chapter from past releases, plus new-chapter notifications.",
      "f4t": "Profile & achievements",
      "f4d": "Reading level, titles, avatar frames, achievements and statistics.",
      "f5t": "Novels & read-aloud",
      "f5d": "A comfortable novel reader with themes and background text-to-speech. Chapters work offline.",
      "f6t": "Move in without losses",
      "f6d": "Restore Mihon, Tachiyomi, Kotatsu and Futon backups: library, history and trackers.",
      "start.title": "Getting started",
      "start.lead": "Three steps and you're reading.",
      "start.1a": "Grab the APK from",
      "start.1b": "releases",
      "start.1c": "and allow installs from unknown sources.",
      "start.2": "The first launch asks what you read and enables matching sources.",
      "start.3": "Have a Mihon, Tachiyomi or Kotatsu backup? Restore it — your library and history move over.",
      "donate.title": "Support the project",
      "donate.text": "Hanten is free with no ads and made by one person. If you enjoy it, buy the developer a coffee.",
      "donate.btn": "Support on Ko-fi",
      "ack": "Hanten is a fork of Kotatsu and Futon. Thanks to their developers, Mihon/Tachiyomi, keiyoushi and translators.",
      "sources": "Source code:",
      "app": "app",
      "parsers": "parsers",
      "m.open": "Open in app",
      "m.source": "Read on source site",
      "m.dl": "Download Hanten",
      "m.kofi": "☕ Support on Ko-fi",
      "m.noapp.pre": "No app yet? Install the APK from",
      "m.noapp.post": "— the link will open automatically.",
      "m.fallback": "Open manga in Hanten",
      "m.src": "Source:"
    }
  };

  function lang() {
    var saved = null;
    try { saved = localStorage.getItem("hanten-lang"); } catch (e) {}
    if (saved === "ru" || saved === "uk" || saved === "en") return saved;
    var nav = (navigator.language || "en").toLowerCase();
    if (nav.indexOf("uk") === 0) return "uk";
    return nav.indexOf("ru") === 0 ? "ru" : "en";
  }

  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = (DICT[l] || {})[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === l);
    });
  }

  function set(l) {
    try { localStorage.setItem("hanten-lang", l); } catch (e) {}
    apply(l);
  }

  window.HantenI18n = { apply: apply, set: set, lang: lang, dict: function (l) { return DICT[l] || DICT.en; } };
  document.addEventListener("DOMContentLoaded", function () { apply(lang()); });
})();
