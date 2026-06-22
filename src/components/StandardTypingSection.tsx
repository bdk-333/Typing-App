import { createMemo, createSignal } from "solid-js";
import { TypingTest } from "./TypingTest";
import { TestConfigBar, createInitialConfig } from "./TestConfigBar";
import { loadResults, resultsForMode, saveResults, type Result } from "../lib/storage";
import { buildTargetText, type TestConfig, type TestFormat } from "../lib/typing/words";

type StandardTypingSectionProps = {
  onResultsChange?: (results: Result[]) => void;
};

export function StandardTypingSection(props: StandardTypingSectionProps) {
  const [config, setConfig] = createSignal<TestConfig>(createInitialConfig());
  const [target, setTarget] = createSignal(buildTargetText(createInitialConfig()));
  const [results, setResults] = createSignal<Result[]>(loadResults());
  const [sessionKey, setSessionKey] = createSignal(0);

  const modeResults = createMemo(() => resultsForMode(results(), "standard"));

  function applyConfig(next: Partial<TestConfig>) {
    const merged = { ...config(), ...next };
    setConfig(merged);
    setTarget(buildTargetText(merged));
    setSessionKey((value) => value + 1);
  }

  function newTest() {
    setTarget(buildTargetText(config()));
    setSessionKey((value) => value + 1);
  }

  return (
    <section id="practice" class="practice-section">
      <div class="section-heading">
        <h2>Standard typing</h2>
        <p>Timed, word-count, or quote tests with live metrics.</p>
      </div>

      <TestConfigBar
        config={config()}
        onFormatChange={(format: TestFormat) => applyConfig({ format })}
        onTimeChange={(timeSeconds) => applyConfig({ timeSeconds })}
        onWordCountChange={(wordCount) => applyConfig({ wordCount })}
        onNewTest={newTest}
      />

      <TypingTest
        target={target()}
        resetKey={sessionKey()}
        modeLabel="Standard"
        timeLimitSeconds={config().format === "time" ? config().timeSeconds : undefined}
        infiniteWords={config().format === "time"}
        onNewTest={newTest}
        onComplete={({ metrics, elapsedSeconds }) => {
          const result: Result = {
            id: crypto.randomUUID(),
            mode: "standard",
            rawWpm: metrics.rawWpm,
            netWpm: metrics.netWpm,
            accuracy: metrics.accuracy,
            seconds: elapsedSeconds,
            mistakes: metrics.mistakes,
            createdAt: new Date().toISOString(),
            label:
              config().format === "time"
                ? `${config().timeSeconds}s`
                : config().format === "words"
                  ? `${config().wordCount} words`
                  : "quote",
          };
          setResults((current) => {
            const next = [result, ...current];
            saveResults(next);
            props.onResultsChange?.(next);
            return next;
          });
        }}
      />

      <div class="section-meta">
        <span>{modeResults().length} standard runs saved</span>
      </div>
    </section>
  );
}
