# Unrestricted Grammar (Type-0) — Bilingual Educational Website

Plain HTML5 + CSS3 + vanilla JavaScript. No build step, no packages.

## Open in VS Code / Live Server
1. VS Code: File > Open Folder > `unrestricted-grammar-website`.
2. Install the "Live Server" extension, right-click `index.html` > "Open with Live Server".
3. Or simply double-click `index.html` (fonts need internet; fallbacks are used offline).

## Language
Use the **EN / ID** buttons in the navigation bar. The choice is saved in localStorage. Default language: `defaultLang` in `SITE_CONFIG`.

## Edit your information
Everything editable is in the `SITE_CONFIG` block at the top of **`js/config.js`** (shared by all three pages):
- `youtubeUrl`: paste your link (`youtube.com/watch?v=ID`, `youtu.be/ID` or `youtube.com/shorts/ID`). Until set, a placeholder is shown and nothing links out.
- `student.name`, `student.nim`, `student.className`, `student.studyProgram`, `student.university`, `student.course`, `student.project`.

No HTML editing is needed; the About section and footer render from these values.

## Files
`index.html` (original page), `context-free-language.html`, `applications-of-formal-languages-and-automata.html`,
`css/style.css`, `css/pages.css`, `js/config.js`, `js/script.js`, `js/pages.js`, `js/page-cfl.js`, `js/page-apps.js`, `README.md`, `CHANGELOG.md`.
