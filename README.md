# Next-Gen Touch Typing

A high-performance, local-first web app for touch typing, code practice, and overspeed training.

The long-term goal is to help typists break through the “OK Plateau” with fast feedback, honest analytics, and training modes based on deliberate motor practice. The app is intended to be easy to clone from GitHub and run locally with minimal setup.

> Current status: planning docs only. The runnable app has not been scaffolded yet.

## Vision

Next-Gen Touch Typing is a browser-based typing trainer focused on:

- Ultra-low-latency typing feedback
- Clean, distraction-free practice sessions
- Skill baselines through an orientation test
- Standard prose typing tests with fair analytics
- VS Code-inspired code typing practice
- “Force Push” overspeed intervals at 115%+ of baseline speed
- Soft, customizable themes driven by CSS variables
- Local personal leaderboards, with optional global leaderboards later

## Product Principles

- **Web app first:** This project is not a desktop-first app. It should run as a normal local web app after cloning the repo.
- **Easy to launch:** The eventual goal is one or two simple scripts, ideally double-clickable on Windows/macOS/Linux.
- **Local-first:** The app should work offline for practice, analytics, themes, and personal score history.
- **Performance before spectacle:** Typing feedback must stay responsive even at very high speeds.
- **Fair metrics:** Scores should be separated by mode, duration, text type, and difficulty.
- **Solo-dev friendly:** MVP scope should stay narrow enough to build, test, and polish.

## Planned Tech Stack

The current preferred stack is:

- **Frontend:** SolidJS
- **Build Tool:** Vite
- **Language:** TypeScript
- **Editor Engine:** CodeMirror 6 for coding mode
- **Styling:** CSS custom properties mapped from JSON themes
- **Local Storage:** IndexedDB or SQLite-in-browser option to be decided
- **Optional Hosted Backend:** Redis Sorted Sets for global leaderboards

Tauri may be considered later as an optional wrapper, but the primary product direction is a web app, not a desktop application.

## Core Modes

### Orientation Test

The first-run baseline test should estimate the user’s comfortable speed and accuracy. This baseline will guide difficulty, pacing, and Force Push targets.

Tracked metrics:

- Raw WPM
- Net WPM
- Accuracy
- Error rate
- Inter-keystroke timing
- Weak characters, bigrams, and transitions

### Standard Typing Mode

Standard mode focuses on prose typing with multiple test formats:

- Timed tests
- Word-count tests
- Quote or paragraph tests
- Difficulty-tagged text
- Fair score separation by mode and length

### Coding Mode

Coding mode should feel closer to practicing inside an editor than typing plain text.

Planned behavior:

- CodeMirror 6 editor surface
- Syntax-highlighted target snippets
- Ghost text overlay
- Sequential typing validation
- Blocked arbitrary cursor clicks
- Auto-indentation behavior
- Language presets for Python, C, C++, Java, and JavaScript

### Force Push Mode

Force Push is the overspeed training mode.

The user types short bursts faster than their current comfortable baseline, usually around 115% to 125% of recent speed. During bursts, errors are allowed without harsh penalty so the user can push speed and expose hidden bottlenecks.

Planned session structure:

- Warm-up
- Overspeed bursts
- Recovery intervals
- Cool-down
- Post-session weak-pattern report

## Analytics

The analytics system should avoid mixing incomparable results. Scores should be grouped by:

- Mode
- Test duration or word count
- Content type
- Difficulty tier
- Language, for code tests
- Input settings

Planned insights:

- Raw WPM and Net WPM
- Accuracy
- Character-level errors
- Weak bigrams and trigrams
- Speed variance
- Pre-error timing spikes
- Best scores vs recent moving average

## Theming

Themes should be powered by semantic CSS variables on `:root`.

Example variable targets:

```css
:root {
  --bg-color: #1e1e2e;
  --main-color: #cdd6f4;
  --caret-color: #f38ba8;
  --sub-color: #6c7086;
  --error-color: #f38ba8;
  --panel-bg-color: #181825;
}
```

Theme JSON should map cleanly to these variables so themes can be imported, exported, and swapped instantly.

Initial theme inspirations:

- Catppuccin
- Nord
- Dracula
- Soft custom pastel palettes

## Leaderboards

The MVP should support a local personal leaderboard first. This means the user can compete against their own previous records even without an internet connection.

Global leaderboards can be added later with a hosted backend. Redis Sorted Sets are the preferred model for that future version because they support fast score updates and rank lookups.

## Intended Repository Experience

The final repository should be easy for a non-expert to run.

Planned launch options:

- `npm install` then `npm run dev` for developers
- A Windows double-click script such as `run-app.bat`
- A macOS/Linux script such as `run-app.sh`
- Clear troubleshooting notes for missing Node.js or blocked ports

## MVP Scope

The first MVP should include:

- SolidJS app scaffold
- Zen typing canvas
- Basic orientation test
- Standard prose typing mode
- Local analytics and personal history
- CSS-variable theme engine
- A few built-in pastel themes
- First-pass Force Push mode

The MVP should not initially require:

- User accounts
- Hosted servers
- Global leaderboards
- Tauri packaging
- Full code editor parity with VS Code
- Complex generated training plans

## Development Notes

Two project docs should be kept updated:

- `README.md` explains the app for users, contributors, and GitHub visitors.
- `PROGRESS.md` tracks the working plan, decisions, current progress, and remaining tasks.

If a major product or technical decision is ambiguous, pause and ask before implementing.
