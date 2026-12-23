/* ============================================================================
 * КОНФИГ ПРОЕКТОВ — единственный файл, который нужно править.
 *
 * Новый проект: добавьте ссылку на репозиторий в projects. Название, описание,
 * язык, версию, файлы для скачивания, README и дату обновления сайт возьмёт с GitHub.
 * Порядок в projects не важен: список сортируется по последнему обновлению.
 *
 * Избранное: названия репозиториев в featured, порядок — как написано.
 *
 * Если данных GitHub мало, вместо ссылки можно написать объект. Обязателен только repo:
 *   {
 *     repo: "https://github.com/DezFix/Name",
 *     title: "Name",                 // имя на сайте
 *     page: "/name/",                // своя страница вместо автоматической
 *     platforms: ["windows"],        // иначе — из topics и файлов релиза (.apk, .exe…)
 *     platformText: "windows 10/11", // подпись вместо списка платформ
 *     lang: "flutter",               // иначе — основной язык репозитория
 *     version: "v1",                 // если на GitHub нет релизов
 *     icon: "/icon.png",             // картинка или эмодзи для карточки избранного
 *     flags: ["offline"],            // метки в карточке; иначе — topics
 *     desc: { ru: "", uk: "", en: "" },  // описание в списке; можно просто строку
 *     lead: { ru: "", uk: "", en: "" },  // длинное описание для избранного
 *     action: { href: "", text: { ru: "", uk: "", en: "" } } // кнопка вместо «скачать»
 *   }
 * ========================================================================== */
window.SITE = {
  featured: ["Hanten", "PotatoPC"],

  projects: [
    "https://github.com/DezFix/Offloop",
    "https://github.com/DezFix/RustForge",

    {
      repo: "https://github.com/DezFix/Hanten",
      page: "/hanten/",
      platforms: ["android"],
      icon: "/icon.png",
      flags: ["130+ sources", "offline", "no-ads", "no-account"],
      desc: {
        ru: "Манга, манхва и ранобэ в одном приложении. Офлайн, без рекламы.",
        uk: "Манґа, манхва та ранобе в одному застосунку. Офлайн, без реклами.",
        en: "Manga, manhwa and light novels in one app. Offline, no ads."
      },
      lead: {
        ru: "Читалка манги, манхвы и ранобэ для Android. Русские и украинские источники из коробки, офлайн, переезд с Mihon / Tachiyomi / Kotatsu.",
        uk: "Читалка манґи, манхви та ранобе для Android. Українські та російські джерела одразу, офлайн, переїзд з Mihon / Tachiyomi / Kotatsu.",
        en: "Manga, manhwa and light novel reader for Android. Russian and Ukrainian sources out of the box, offline, migrate from Mihon / Tachiyomi / Kotatsu."
      }
    },
    {
      repo: "https://github.com/DezFix/PotatoPC",
      page: "/potatopc/",
      platforms: ["windows"],
      platformText: "windows 10/11",
      version: "v7",
      icon: "🥔",
      flags: ["rollback", "portable", "winget", "sha256-verified"],
      action: { href: "/potatopc/#run", text: { ru: "▶ запуск", uk: "▶ запуск", en: "▶ run" } },
      desc: {
        ru: "Ускорение, очистка, защита и тест Windows для слабых ПК. Все твики с откатом.",
        uk: "Прискорення, очищення, захист і тест Windows для слабких ПК. Усі твіки з відкатом.",
        en: "Speed up, clean, protect and test Windows on low-end PCs. Every tweak can be undone."
      },
      lead: {
        ru: "Ускорение, очистка, защита и проверка Windows 10/11 для слабых ПК. Оценка системы 0–100, твики с пресетами, тест железа — и откат любого изменения.",
        uk: "Прискорення, очищення, захист і перевірка Windows 10/11 для слабких ПК. Оцінка системи 0–100, твіки з пресетами, тест заліза — і відкат будь-якої зміни.",
        en: "Speed up, clean, protect and check Windows 10/11 on low-end PCs. A 0–100 system score, tweak presets, a hardware test — and every change can be rolled back."
      }
    },
    {
      repo: "https://github.com/DezFix/glyph",
      title: "Glyph",
      page: "/glyph/",
      platforms: ["windows"],
      version: "mvp",
      desc: {
        ru: "Офлайн-инструменты для PDF: распознавание сканов и фото (RU/UK/EN) и конвертация в Word с сохранением вёрстки.",
        uk: "Офлайн-інструменти для PDF: розпізнавання сканів і фото (RU/UK/EN) та конвертація у Word зі збереженням верстки.",
        en: "Offline PDF tools: OCR for scans and photos (RU/UK/EN) and conversion to Word that keeps the layout."
      }
    },
    {
      repo: "https://github.com/DezFix/TN",
      page: "/tn/",
      platforms: ["android"],
      lang: "flutter",
      desc: {
        ru: "Заметки в виде Telegram-чата: темы, хэштеги, голосовые, задачи по расписанию, виджеты.",
        uk: "Нотатки у вигляді Telegram-чату: теми, хештеги, голосові, задачі за розкладом, віджети.",
        en: "Notes that feel like a Telegram chat: topics, hashtags, voice notes, scheduled tasks, widgets."
      }
    },
    {
      repo: "https://github.com/DezFix/OctopusBridge",
      page: "/octopusbridge/",
      platforms: ["windows"],
      desc: {
        ru: "Перевод и моддинг игр на Twine / Ren'Py / RPG Maker / Tyrano. AI-перевод, глоссарий, save editor.",
        uk: "Переклад і модинг ігор на Twine / Ren'Py / RPG Maker / Tyrano. AI-переклад, глосарій, save editor.",
        en: "Translate and mod Twine / Ren'Py / RPG Maker / Tyrano games. AI translation, glossary, save editor."
      }
    },
    {
      repo: "https://github.com/DezFix/DwV",
      page: "/dwv/",
      platforms: ["windows", "browser"],
      platformText: "windows + browser ext",
      lang: "rust",
      desc: {
        ru: "Менеджер загрузок: перехват из браузера, докачка, видео через yt-dlp, торренты.",
        uk: "Менеджер завантажень: перехоплення з браузера, докачування, yt-dlp, торенти.",
        en: "Download manager: browser interception, resume, yt-dlp video, torrents."
      }
    },
    {
      repo: "https://github.com/DezFix/OpenSwitch",
      page: "/openswitch/",
      platforms: ["windows"],
      desc: {
        ru: "Автопереключение раскладки EN/RU/UA. Открытая замена Punto Switcher.",
        uk: "Автоперемикання розкладки EN/RU/UA. Відкрита заміна Punto Switcher.",
        en: "Automatic EN/RU/UA keyboard layout switcher. An open Punto Switcher alternative."
      }
    },
    {
      repo: "https://github.com/DezFix/AvG",
      page: "/avg/",
      platforms: ["windows", "android"],
      platformText: "windows → android",
      lang: "rust/tauri",
      desc: {
        ru: "Оптимизатор Android в один клик через ADB: профили, откат изменений.",
        uk: "Оптимізатор Android в один клік через ADB: профілі, відкат змін.",
        en: "One-click Android optimizer over ADB: profiles, full rollback."
      }
    },
    {
      repo: "https://github.com/DezFix/R.Db",
      page: "/rdb/",
      platforms: ["browser"],
      platformText: "browser ext",
      version: "2.x",
      desc: {
        ru: "Homelab-дашборд на новой вкладке: закладки, 13 виджетов, статус серверов. Без Docker.",
        uk: "Homelab-дашборд на новій вкладці: закладки, 13 віджетів, статус серверів. Без Docker.",
        en: "Homelab dashboard on your new tab: bookmarks, 13 widgets, server status. No Docker."
      }
    }
  ]
};
