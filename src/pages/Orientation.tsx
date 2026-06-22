import { Show, createSignal } from "solid-js";
import { MonkeyLayout } from "../components/MonkeyLayout";
import { TypingTest } from "../components/TypingTest";
import { loadBaseline, saveBaseline, type Result, loadResults, saveResults } from "../lib/storage";
import { orientationText } from "../lib/typing/words";

const ORIENTATION_SECONDS = 60;

export function OrientationPage() {
  const [target, setTarget] = createSignal(orientationText());
  const [baseline, setBaseline] = createSignal(loadBaseline());
  const [lastRun, setLastRun] = createSignal<Result | null>(null);
  const [sessionKey, setSessionKey] = createSignal(0);

  function newTest() {
    setTarget(orientationText());
    setSessionKey((value) => value + 1);
  }

  return (
    <MonkeyLayout title="Orientation Test">
      <section class="info-panel">
        <p>
          Type naturally for {ORIENTATION_SECONDS} seconds. This establishes your comfortable baseline for Force
          Push targets and difficulty pacing. Results are stored locally and kept separate from standard scores.
        </p>
        <Show when={baseline()}>
          {(value) => (
            <div class="baseline-chip">
              Current baseline: <strong>{value().netWpm.toFixed(0)} net wpm</strong> ·{" "}
              {value().accuracy.toFixed(1)}% accuracy
            </div>
          )}
        </Show>
      </section>

      <TypingTest
        target={target()}
        resetKey={sessionKey()}
        modeLabel="Orientation"
        timeLimitSeconds={ORIENTATION_SECONDS}
        infiniteWords
        onNewTest={newTest}
        onComplete={({ metrics, elapsedSeconds }) => {
          const result: Result = {
            id: crypto.randomUUID(),
            mode: "orientation",
            rawWpm: metrics.rawWpm,
            netWpm: metrics.netWpm,
            accuracy: metrics.accuracy,
            seconds: elapsedSeconds,
            mistakes: metrics.mistakes,
            createdAt: new Date().toISOString(),
            label: "60s baseline",
          };

          const nextBaseline = {
            rawWpm: metrics.rawWpm,
            netWpm: metrics.netWpm,
            accuracy: metrics.accuracy,
            updatedAt: new Date().toISOString(),
          };

          saveBaseline(nextBaseline);
          setBaseline(nextBaseline);
          setLastRun(result);

          const existing = loadResults();
          saveResults([result, ...existing]);
        }}
      />

      <Show when={lastRun()}>
        {(run) => (
          <section class="info-panel success">
            <strong>Baseline updated.</strong>
            <span>
              {run().netWpm.toFixed(0)} net wpm · {run().accuracy.toFixed(1)}% accuracy · saved locally
            </span>
          </section>
        )}
      </Show>
    </MonkeyLayout>
  );
}
