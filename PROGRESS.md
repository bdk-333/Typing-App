# Next-Gen Touch Typing Progress

Last updated: 2026-06-21

## Current Status

Second draft: multi-page app with routed modes, Monkeytype-style UI for prose training, VS Code-style shell for code mode, orientation baseline flow, settings/customization, and improved typing UX.

## Working Agreement

- Keep this file updated as the project evolves.
- Keep `README.md` accurate for public GitHub readers.
- Ask before making major ambiguous decisions.
- Prefer small, working milestones over a giant half-built system.
- Treat the app as web-first unless the owner explicitly chooses a desktop wrapper later.

## Key Product Decisions

### Confirmed

- Build a web app, not a desktop-first application.
- Make the repository easy to clone and run.
- Prioritize low-latency typing feedback.
- Support offline/local use.
- Show personal previous scores when global leaderboards are unavailable.
- Use a soft, customizable theme system.
- Build toward prose typing, code typing, analytics, and Force Push training.

### Assumed For Now

- SolidJS + Vite + TypeScript will be used for the frontend.
- CodeMirror 6 will be used for coding mode.
- Themes will use `:root` CSS variables mapped from JSON properties.
- Local personal scores will be stored client-side first. The first draft uses `localStorage`; IndexedDB can replace it when analytics become richer.
- Redis leaderboards will be deferred until a hosted/global mode exists.
- Tauri will be deferred or optional because the current direction is web app first.

### Needs Owner Confirmation Later

- Whether to support Tauri as an optional packaged build after the web MVP.
- Whether the easy-launch script should install dependencies automatically or only start an already-installed app. Current draft installs automatically if dependencies are missing.
- Which local storage layer to use: IndexedDB, SQLite/WASM, or another option.
- Whether accounts/login are ever needed for global leaderboards.
- Exact default aesthetic: Catppuccin-first, Nord-first, Dracula-first, or custom house theme.

## Project Roadmap

### Phase 0 — Planning And Repo Setup

Status: Mostly complete

Goals:

- Create `README.md`.
- Create `PROGRESS.md`.
- Decide MVP boundaries.
- Scaffold the web app.
- Add basic scripts and documentation.

Done:

- Created initial public README plan.
- Created this progress tracker.
- Incorporated research proposal direction into project scope.
- Scaffolded SolidJS + Vite + TypeScript.
- Added `npm` scripts for dev, build, and preview.
- Added `run-app.bat` and `run-app.sh`.
- Added `Open Typing App.bat` as the simplest Windows entry point.
- Added first website draft.

Remaining:

- Add formatting and linting choices.
- Improve first-run messaging if Node.js is missing.
- Add a polished empty/error state for missing Node.js.

### Phase 1 — Core Typing Engine

Status: In progress

Goals:

- Build the main typing state machine.
- Render target text efficiently.
- Track typed input per character.
- Calculate Raw WPM, Net WPM, accuracy, and elapsed time.
- Avoid full component re-renders per keystroke.

Done:

- Added first standard prose typing loop.
- Added character-level correct/error state.
- Added live Raw WPM, Net WPM, accuracy, and elapsed time.
- Added restart behavior.

Acceptance checks:

- SolidJS signals update only the affected DOM regions.
- Typing remains responsive at high simulated input rates.
- Metrics update correctly during and after a test.
- Restarting a test resets all state cleanly.

### Phase 2 — Zen Typing Canvas

Status: In progress

Goals:

- Create the distraction-free typing screen.
- Fade peripheral UI after first keystroke.
- Add a smooth custom caret.
- Support keyboard-only flow.

Done:

- Added first zen typing card.
- Added peripheral UI fade after typing begins.
- Added custom caret styling.
- Rebuilt typing surface with Monkeytype-style layout (separate from code mode).
- Added configurable caret styles (line, block, outline) and font sizes.
- Fixed caret to track the active character instead of sitting at text end.

Acceptance checks:

- UI chrome fades to zero opacity during active typing.
- Caret movement uses performant transforms where possible.
- Text remains readable across built-in themes.

### Phase 3 — Orientation Test

Status: In progress

Goals:

- Add first-run baseline test.
- Estimate comfortable WPM and accuracy.
- Store baseline locally.
- Use baseline to seed Force Push targets.

Done:

- Added dedicated `/orientation` page with 60-second baseline test.
- Baseline saved separately in `localStorage`.
- Force Push page reads baseline for overspeed target preview.

Acceptance checks:

- Orientation results are saved locally.
- Baseline is separated from normal leaderboard scores.
- Retaking orientation updates the baseline intentionally.

### Phase 4 — Local Analytics And History

Status: Not started

Goals:

- Store local test results.
- Show personal bests and recent scores.
- Separate scores fairly by mode, duration, and content type.
- Track weak characters and bigrams.

Done:

- Added first local personal score list.
- Added best local score summary.
- Stored completed runs in `localStorage`.

Acceptance checks:

- Previous scores appear without internet.
- Different test modes do not pollute each other’s rankings.
- Weak-pattern summaries are generated from actual mistakes.

### Phase 5 — Theme Engine

Status: In progress

Goals:

- Define semantic CSS variables.
- Add default pastel themes.
- Support JSON theme imports.
- Apply themes instantly.

Done:

- Added semantic `:root` CSS variables.
- Added Catppuccin, Nord, and Dracula-inspired themes.
- Added instant theme switching.

Acceptance checks:

- Styling architecture relies on `:root` CSS variables.
- JSON theme properties map predictably to CSS variables.
- Theme swapping does not require app reload.

### Phase 6 — Force Push Mode

Status: Not started

Goals:

- Build overspeed interval sessions.
- Calculate targets from recent baseline speed.
- Add visual pacing for 115%+ speed.
- Reduce or remove accuracy penalties during bursts.
- Report exposed weak patterns after sessions.

Acceptance checks:

- Burst targets are based on actual user history.
- Errors do not block progress during overspeed bursts.
- Results distinguish speed exploration from normal scored tests.

### Phase 7 — Coding Mode

Status: In progress

Goals:

- Integrate CodeMirror 6.
- Display syntax-highlighted target snippets.
- Add ghost text overlays.
- Force sequential entry.
- Add first language support for Python, C/C++, Java, and JavaScript.

Done:

- Added dedicated `/code` page with VS Code-inspired layout (activity bar, sidebar, tabs, status bar).
- CodeMirror integration still pending.

Acceptance checks:

- Cursor clicks cannot skip ahead or edit arbitrary text.
- Typed content validates against hidden target state.
- Auto-indentation works for initial supported languages.
- Coding scores are separated by language and snippet difficulty.

### Phase 8 — Difficulty Modeling

Status: Not started

Goals:

- Add basic text difficulty scoring.
- Track punctuation, casing, numbers, and awkward bigrams.
- Add Shannon entropy for code snippets.
- Consider Carpalx-style effort scoring later.

Acceptance checks:

- Snippets can be tagged with difficulty tiers.
- Difficulty is visible in analytics.
- Scores can be filtered or grouped by difficulty.

### Phase 9 — Optional Global Leaderboards

Status: Not started

Goals:

- Design hosted leaderboard API.
- Use Redis Sorted Sets for ranking.
- Keep local-only fallback behavior.
- Prevent unfair score mixing.

Acceptance checks:

- Scores can be written to Redis with sorted set semantics.
- Top ranks can be fetched efficiently.
- User rank can be fetched efficiently.
- App still works when offline or backend is unavailable.

### Phase 10 — Packaging And Release

Status: Not started

Goals:

- Add clear developer run instructions.
- Add double-clickable launch scripts.
- Add production build instructions.
- Add troubleshooting docs.
- Optionally evaluate Tauri or PWA packaging.

Acceptance checks:

- A fresh clone can be started with documented commands.
- Non-technical users have a simple launch path.
- Build output is suitable for GitHub sharing.

## Current Task

Improve usability of the first draft:

- Split modes into separate routed pages
- Monkeytype-style UI for prose/orientation/force push
- VS Code-style UI shell for code mode only
- Settings page for theme and typing preferences
- Orientation baseline flow
- Standard mode test formats (time, words, quote)

## Immediate Next Tasks

Recommended next implementation order:

1. Add Force Push burst session prototype.
2. Integrate CodeMirror 6 on the code page.
3. Improve score history schema and analytics.
4. Extract typing engine into reusable modules (partially done).
5. Add weak-character and weak-bigram summaries.
6. Add scroll-into-view for long timed tests.

## Open Questions

- Should the first runnable version keep using `npm`, or switch to `pnpm` later?
- Should the Windows launcher hide the server window entirely, or is a minimized server window acceptable?
- Should the app be a PWA so users can “install” it from the browser?
- Is global leaderboard support required before public release, or can it wait?
- Should Tauri be removed entirely from the plan or kept as a future optional wrapper?

## Notes From Research Proposal

Important concepts to preserve:

- The “OK Plateau” should be treated as a real design target.
- Force Push mode should use overspeed bursts to push beyond comfortable automaticity.
- Error signatures matter more than raw accuracy alone.
- Weak bigrams, awkward transitions, punctuation, casing, and symbols should influence difficulty.
- Code typing difficulty differs from prose because of symbols, indentation, entropy, and structure.
- SolidJS is preferred because fine-grained reactivity supports low-latency typing feedback.
- CodeMirror 6 is preferred over Monaco because it is smaller and easier to constrain.
- Redis Sorted Sets are useful later for global leaderboard ranking.

## Change Log

### 2026-06-21 (later)

- Restructured app into separate routed pages (`/`, `/type`, `/orientation`, `/force-push`, `/code`, `/settings`).
- Added Monkeytype-style layout for prose training modes with config bar (time, words, quote).
- Added VS Code-inspired layout shell for code mode only.
- Added settings page (theme, font size, caret style, zen mode, live stats).
- Added orientation baseline test and Force Push target preview.
- Extracted shared modules for themes, settings, storage, metrics, and word generation.
- Fixed caret positioning on active character; improved timed test completion logic.

### 2026-06-21

- Created initial `README.md`.
- Created initial `PROGRESS.md`.
- Set web-first direction and deferred desktop wrapper decisions.
- Scaffolded SolidJS + Vite + TypeScript first draft.
- Added zen typing canvas, live metrics, themes, and local scores.
- Added `run-app.bat` and `run-app.sh`.
- Added `Open Typing App.bat` for simple double-click launch.
- Fixed Vite to use `http://127.0.0.1:5173/` so launch scripts open the correct URL.
- Verified production build with `npm run build`.
