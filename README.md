# HSC ICT Practice Hub

A free, offline MCQ practice web app for Bangladeshi HSC (Higher Secondary
Certificate) ICT students, covering all six chapters of the HSC ICT syllabus.

**Live demo:** https://alrafinayan.github.io/hsc-ict-practice-hub/

No account, no tracking, no internet needed after the page loads — progress is
stored only in your own browser.

## Features

- **All 6 HSC ICT chapters** with topic lists:
  1. Information & Communication Technology: World and Bangladesh Perspective
  2. Communication Systems and Networking
  3. Number Systems and Digital Devices
  4. Introduction to Web Design and HTML
  5. Programming Language (C)
  6. Database Management System
- **Built-in MCQ bank** — 36 questions (6 per chapter), each with four options
  and a written explanation.
- **Practice mode** — instant right/wrong feedback with explanations, chapter
  filter, full-text search across questions/topics/options, and a
  "bookmarked only" filter.
- **Timed exam mode** — configurable paper (10, 25 or 36 questions; the
  standard board-style paper is 25 questions in 25 minutes, one minute per
  question), mixed or single-chapter, auto-submit when time runs out, result
  with percentage and HSC letter grade (A+ … F), and a wrong/skipped answer
  review with explanations.
- **Mastery dashboard** — per-chapter progress bars (mastered = latest attempt
  correct), attempted counts, overall mastery, answer accuracy, bookmark
  count, and recent exam history.
- **Bookmarks** — star tricky questions in practice or from the exam review.
- **Personal notes** — one auto-saving note space per chapter for formulas,
  shortcuts and mistakes to avoid.
- **Your data, your device** — progress persists in `localStorage`;
  export/import progress as JSON (import merges instead of overwriting, so
  switching devices never loses work), plus a full reset option.
- **Works offline** — plain HTML/CSS/JavaScript, no frameworks, no CDN, no
  web fonts. Just open `index.html`.

## How to run

Open `index.html` in any modern browser — that's it.

Or serve it locally:

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: dashboard, practice, exam, notes, data tabs |
| `styles.css` | Responsive styling (no external fonts or frameworks) |
| `app.js` | Browser app: chapter/question data, rendering, exam timer, storage |
| `logic.js` | Pure, testable logic (UMD: works in browser and Node) — scoring, filtering, shuffling, chapter stats/mastery, bookmark toggling, progress validation/merge for import |
| `tests/logic.test.js` | Unit tests for `logic.js` using the built-in Node test runner |

## Tests

Requires Node.js (18+). No dependencies to install:

```bash
node --test
```

## License

[MIT](LICENSE) © Al Rafi Nayan
