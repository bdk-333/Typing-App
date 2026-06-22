import { For, Show, createMemo, createSignal } from "solid-js";
import { A } from "@solidjs/router";
import type { Result, TestMode } from "../lib/storage";
import { loadResults, resultsForMode } from "../lib/storage";

const MODE_LABELS: Record<TestMode, string> = {
  standard: "Standard",
  orientation: "Orientation",
  "force-push": "Force Push",
  code: "Code",
};

const MODE_FILTERS: Array<TestMode | "all"> = ["all", "standard", "orientation"];

type TestHistoryProps = {
  results?: Result[];
  compact?: boolean;
  title?: string;
};

export function TestHistory(props: TestHistoryProps) {
  const [filter, setFilter] = createSignal<TestMode | "all">("all");
  const source = () => props.results ?? loadResults();

  const filtered = createMemo(() => {
    const all = source();
    const current = filter();
    if (current === "all") return all;
    return resultsForMode(all, current);
  });

  return (
    <section class="history-section" classList={{ compact: props.compact }}>
      <div class="history-header">
        <div>
          <h2>{props.title ?? "Test history"}</h2>
          <p>Past runs stored locally, grouped by mode.</p>
        </div>
        <Show when={props.compact}>
          <A href="/history" class="btn btn-ghost history-link">
            full history
          </A>
        </Show>
      </div>

      <div class="history-filters" role="tablist" aria-label="Filter by mode">
        <For each={MODE_FILTERS}>
          {(mode) => (
            <button
              type="button"
              class="history-filter"
              classList={{ active: filter() === mode }}
              onClick={() => setFilter(mode)}
            >
              {mode === "all" ? "all" : MODE_LABELS[mode].toLowerCase()}
            </button>
          )}
        </For>
      </div>

      <Show
        when={filtered().length > 0}
        fallback={<p class="history-empty">No runs yet for this filter. Finish a test to see it here.</p>}
      >
        <div class="history-table-wrap">
          <table class="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Mode</th>
                <th>Test</th>
                <th>Raw</th>
                <th>Net</th>
                <th>Acc</th>
                <th>Time</th>
                <th>Err</th>
              </tr>
            </thead>
            <tbody>
              <For each={filtered().slice(0, props.compact ? 8 : 30)}>
                {(result) => (
                  <tr>
                    <td>{formatDate(result.createdAt)}</td>
                    <td>{MODE_LABELS[result.mode]}</td>
                    <td>{result.label ?? "—"}</td>
                    <td>{result.rawWpm.toFixed(0)}</td>
                    <td>{result.netWpm.toFixed(0)}</td>
                    <td>{result.accuracy.toFixed(1)}%</td>
                    <td>{result.seconds.toFixed(1)}s</td>
                    <td>{result.mistakes}</td>
                  </tr>
                )}
              </For>
            </tbody>
          </table>
        </div>
      </Show>
    </section>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function HistoryPage() {
  return (
    <section class="history-page">
      <TestHistory title="All test history" />
    </section>
  );
}
