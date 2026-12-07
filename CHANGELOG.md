# CHANGELOG

## Added (new files)
- `context-free-language.html` + `js/page-cfl.js`: Context-Free Language page (what, hierarchy, why, CFG derivation, PDA + stack simulator, examples, summary, references).
- `applications-of-formal-languages-and-automata.html` + `js/page-apps.js`: Applications page (compilers, text processing, networks, NLP, verification, digital systems, summary, references).
- `js/pages.js`: shared runtime for the two new pages (same `lang` localStorage key, same header/footer classes, diagram helpers).
- `css/pages.css`: styles used only by the two new pages (reuses variables and classes from `style.css`).
- `js/config.js`: `SITE_CONFIG` (YouTube link, student info, default language), moved out of `script.js` so all pages share it.

## Existing files modified (minimal)
- `index.html`: +1 line, `<script src="js/config.js"></script>` before `script.js`.
- `js/script.js`: (1) the `SITE_CONFIG` block was replaced by a one-line comment (its values are unchanged, now in `config.js`);
  (2) added `navPages` label arrays to `L.en` / `L.id`; (3) one statement appends the two page links to the generated menu.
  No existing text, quiz, simulator, Turing Machine demo, video or author code was changed.
- `css/style.css`: 3 lines appended at the end (slightly tighter nav spacing so 10 links fit; new links tinted).

## Not changed
All Unrestricted Grammar content (EN/ID), quiz, production-rule simulator, Turing Machine demo, glossary, references, video and author sections.

## Notes
- Edit your YouTube link / student info in `js/config.js` (no longer at the top of `script.js`).
- Below about 1150 px wide the header wraps onto two rows because there are now 10 links; this is normal.
- Reference to verify before submission: Aho, Lam, Sethi & Ullman, *Compilers: Principles, Techniques, and Tools* (2nd ed.), the year was left out on purpose.
