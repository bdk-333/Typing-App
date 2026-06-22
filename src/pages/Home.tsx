import { For, Show, createMemo, createSignal } from "solid-js";
import { A } from "@solidjs/router";
import { MonkeyLayout } from "../components/MonkeyLayout";
import { StandardTypingSection } from "../components/StandardTypingSection";
import { TestHistory } from "../components/TestHistory";
import { loadBaseline, loadResults, resultsForMode, type Result } from "../lib/storage";

export function HomePage() {
  const baseline = loadBaseline();
  const [results, setResults] = createSignal<Result[]>(loadResults());
  const standardBest = createMemo(() => {
    const modeResults = resultsForMode(results(), "standard");
    return modeResults.reduce<(typeof modeResults)[0] | undefined>(
      (best, result) => (!best || result.netWpm > best.netWpm ? result : best),
      undefined,
    );
  });

  const modes = [
    {
      href: "#practice",
      title: "Standard",
      description: "Timed, word-count, and quote tests — start typing below.",
      tag: "on this page",
    },
    {
      href: "/orientation",
      title: "Orientation",
      description: "First-run baseline to measure comfortable speed and accuracy.",
      tag: baseline ? "saved" : "start here",
    },
    {
      href: "/force-push",
      title: "Force Push",
      description: "Overspeed bursts at 115%+ of baseline to break through plateaus.",
      tag: "training",
    },
    {
      href: "/code",
      title: "Code",
      description: "VS Code-inspired editor for syntax-aware code typing practice.",
      tag: "editor mode",
    },
  ];

  return (
    <MonkeyLayout>
      <section class="home-hero">
        <p class="eyebrow">local-first typing lab</p>
        <h1 class="home-title">Next-Gen Touch Typing</h1>
        <p class="home-lead">
          Deliberate practice for prose, code, and overspeed training. Standard mode lives right here — other
          modes open on their own pages.
        </p>
      </section>

      <div class="mode-grid">
        <For each={modes}>
          {(mode) => (
            <A href={mode.href} class="mode-card">
              <div class="mode-card-top">
                <h2>{mode.title}</h2>
                <span class="mode-tag">{mode.tag}</span>
              </div>
              <p>{mode.description}</p>
            </A>
          )}
        </For>
      </div>

      <section class="home-stats">
        <Show when={baseline}>
          {(value) => (
            <article class="home-stat-card">
              <span>Baseline</span>
              <strong>{value().netWpm.toFixed(0)} net wpm</strong>
              <small>{value().accuracy.toFixed(1)}% accuracy</small>
            </article>
          )}
        </Show>
        <Show when={standardBest()}>
          {(best) => (
            <article class="home-stat-card">
              <span>Best standard</span>
              <strong>{best().netWpm.toFixed(0)} net wpm</strong>
              <small>{best().accuracy.toFixed(1)}% accuracy</small>
            </article>
          )}
        </Show>
        <article class="home-stat-card">
          <span>Saved runs</span>
          <strong>{results().length}</strong>
          <small>stored locally</small>
        </article>
      </section>

      <StandardTypingSection onResultsChange={setResults} />

      <TestHistory compact title="Recent tests" results={results()} />
    </MonkeyLayout>
  );
}
