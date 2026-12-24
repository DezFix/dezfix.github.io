# dezfix.github.io

**English** · [Русский](README.ru.md)

Website with all DezFix projects: [dezfix.github.io](https://dezfix.github.io/). It is plain HTML, CSS and JavaScript, without a build step or dependencies.

## How it works

The list of projects is in `assets/projects.js`. The description, version, files, README and date of update come from GitHub, so you do not have to edit the site after a release. GitHub's answers are kept in the browser for 30 minutes.

| Path | What it is |
|---|---|
| `index.html`, `assets/hub.js` | Main page with the list of projects |
| `assets/projects.js` | List of projects, the only file to edit |
| `assets/github.js` | Data from GitHub |
| `p/`, `assets/project.js` | Page of a project that has no page of its own |
| `hanten/`, `potatopc/`, `tn/` and other folders | Separate pages of projects |
| `manga/`, `i18n.js` | Page that opens a manga link in the Hanten app |
| `assets/site.js`, `assets/site.css` | Languages, gallery, common look |
| `.well-known/assetlinks.json` | Lets Android open links in Hanten. Do not move or delete it |

## Add a project

1. Open `assets/projects.js`.
2. Add a link to the repository to `projects`:

```js
"https://github.com/DezFix/Name",
```

3. To show the project at the top, add the name of its repository to `featured`.

If GitHub does not have enough data, use an object instead of a link. Its fields are described at the beginning of the file.

## Languages

The site is in Russian, Ukrainian and English. The Russian text is written in HTML, translations are in `window.T` on each page, and common strings are in `assets/site.js`. A project page shows `README.ru.md` to Russian readers if the main README links to it.

## Run locally

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. After a push to `main`, GitHub Pages updates the site by itself.
