# Next-Gen Touch Typing

A local-first web app for deliberate touch typing practice — standard tests, baseline measurement, overspeed training, and (coming soon) code typing.

Built with **SolidJS** and **Vite** for low-latency keystroke feedback. Everything runs in your browser after a simple setup. No account required. Scores and settings are stored on your machine.

---

## Features

### Standard typing (home page)

Monkeytype-style prose tests with live metrics:

- **Timed tests** — 15, 30, 60, or 120 seconds with continuously loading words
- **Word-count tests** — 10, 25, 50, or 100 words
- **Quote tests** — fixed passages
- Live **WPM**, **accuracy**, and **countdown timer** (`mm:ss`)
- Character-level correct / error highlighting
- **Shadow cursor** — races ahead at your target speed so you can practice beating a pace
- **Zen mode** — stats fade while you type (timer stays visible in timed tests)
- Configurable **caret style**, **font size**, and **word layout** (paragraph or single line)

### Orientation test

A 60-second baseline test that measures your comfortable speed and accuracy. Results are saved locally and used for Force Push targets and the shadow cursor.

### Test history

Personal run history stored in `localStorage`, filterable by mode, with a full history page.

### Settings

- Themes: **Catppuccin**, **Nord**, **Dracula**
- Typing appearance: font size, caret style, word layout
- Target speed: custom WPM or orientation baseline
- Behavior: zen mode, live stats toggle

### Code mode (preview)

VS Code-inspired layout shell. Interactive typing with CodeMirror is planned next.

### Force Push (preview)

Overspeed training page with baseline-based target preview. Full burst sessions are planned next.

---

## Quick start

### Requirements

- [Node.js](https://nodejs.org/) **20 or newer**

### Easiest way (Windows)

Double-click **`Open Typing App.bat`**

The script installs dependencies if needed, starts the dev server, and opens the app in your browser.

### Manual setup

```bash
git clone <your-repo-url>
cd "Next-Gen Touch Typing"
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** in your browser.

### Other launch scripts

| Platform      | Script              |
|---------------|---------------------|
| Windows       | `run-app.bat`       |
| macOS / Linux | `sh run-app.sh`     |

These also install dependencies when `node_modules` is missing, then start the server.

### Production build

```bash
npm run build
npm run preview
```

Output goes to the `dist/` folder.

---

## How to use

1. Open the app — standard typing is on the **home page**.
2. **Click the test area** to focus before typing (the background blurs until you do).
3. Choose a **format** (time / words / quote) and start typing — the timer begins on your first keystroke.
4. Use **Tab** to restart the same text, or **Ctrl+Enter** for a new test.
5. Visit **Orientation** to set your baseline, **Settings** to customize the UI, and **History** to review past runs.

### Routes

| Path            | Description                          |
|-----------------|--------------------------------------|
| `/`             | Home + standard typing               |
| `/orientation`  | 60s baseline test                    |
| `/force-push`   | Overspeed training (preview)         |
| `/code`         | Code typing (preview)                |
| `/history`      | Full test history                    |
| `/settings`     | Themes and preferences               |

---

## Tech stack

| Layer        | Choice                          |
|--------------|---------------------------------|
| UI           | SolidJS                         |
| Routing      | `@solidjs/router`               |
| Build        | Vite + TypeScript               |
| Styling      | CSS custom properties (themes)  |
| Storage      | `localStorage` (client-side)    |
| Code editor  | CodeMirror 6 (planned)          |

---

## Project structure

```
├── src/
│   ├── components/     # Typing test, layouts, config bar, history
│   ├── lib/            # Themes, settings, storage, typing engine
│   ├── pages/          # Route pages (home, orientation, code, …)
│   ├── App.tsx         # Router setup
│   └── styles.css      # Global styles
├── Open Typing App.bat # Windows one-click launcher
├── run-app.bat         # Windows dev launcher
├── run-app.sh          # macOS / Linux dev launcher
├── PROGRESS.md         # Development roadmap and status
└── README.md           # This file
```

---

## Troubleshooting

**Node.js not found**  
Install Node.js 20+ from [nodejs.org](https://nodejs.org/) and restart your terminal.

**Port 5173 already in use**  
Stop the other process using that port, or change the port in `vite.config.ts`.

**Browser does not open automatically**  
Start the app with `npm run dev` and open http://127.0.0.1:5173/ manually.

**Scores disappeared**  
Data lives in browser `localStorage`. Clearing site data for this origin will remove history and settings.

---

## Roadmap

Work in progress — see [`PROGRESS.md`](PROGRESS.md) for detailed status.

- [x] Standard typing with timed / words / quote formats
- [x] Orientation baseline test
- [x] Local test history
- [x] Themes and settings
- [x] Shadow cursor / target speed
- [ ] Force Push burst sessions
- [ ] CodeMirror code typing mode
- [ ] Weak-character and bigram analytics
- [ ] Optional global leaderboards

---

## License

No license file is included yet. Add one before publishing if you plan to open-source the project.
