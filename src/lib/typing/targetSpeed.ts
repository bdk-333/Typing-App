import { loadBaseline } from "../storage";
import type { UserSettings } from "../settings";

export function resolveTargetWpm(settings: UserSettings): number {
  if (settings.useBaselineForTarget) {
    const baseline = loadBaseline();
    if (baseline) return Math.max(Math.round(baseline.netWpm), 1);
  }
  return Math.max(settings.targetWpm, 1);
}

export function shadowCursorIndex(elapsedSeconds: number, targetWpm: number): number {
  return Math.floor((elapsedSeconds * targetWpm * 5) / 60);
}
