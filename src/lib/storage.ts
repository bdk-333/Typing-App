export type TestMode = "standard" | "orientation" | "force-push" | "code";

export type Result = {
  id: string;
  mode: TestMode;
  rawWpm: number;
  netWpm: number;
  accuracy: number;
  seconds: number;
  mistakes: number;
  createdAt: string;
  label?: string;
};

export type Baseline = {
  rawWpm: number;
  netWpm: number;
  accuracy: number;
  updatedAt: string;
};

const RESULTS_KEY = "ngtt.results";
const BASELINE_KEY = "ngtt.baseline";

export function loadResults(): Result[] {
  try {
    const raw = localStorage.getItem(RESULTS_KEY);
    if (raw) return JSON.parse(raw) as Result[];

    const legacy = localStorage.getItem("ngtt.standard.results");
    if (legacy) {
      const migrated = JSON.parse(legacy) as Result[];
      saveResults(migrated);
      return migrated;
    }
    return [];
  } catch {
    return [];
  }
}

export function saveResults(results: Result[]) {
  localStorage.setItem(RESULTS_KEY, JSON.stringify(results.slice(0, 50)));
}

export function loadBaseline(): Baseline | null {
  try {
    const raw = localStorage.getItem(BASELINE_KEY);
    return raw ? (JSON.parse(raw) as Baseline) : null;
  } catch {
    return null;
  }
}

export function saveBaseline(baseline: Baseline) {
  localStorage.setItem(BASELINE_KEY, JSON.stringify(baseline));
}

export function resultsForMode(results: Result[], mode: TestMode) {
  return results.filter((result) => result.mode === mode);
}
