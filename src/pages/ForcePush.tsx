import { Show, createMemo } from "solid-js";
import { A } from "@solidjs/router";
import { MonkeyLayout } from "../components/MonkeyLayout";
import { loadBaseline } from "../lib/storage";

export function ForcePushPage() {
  const baseline = createMemo(() => loadBaseline());
  const targetWpm = createMemo(() => {
    const value = baseline();
    if (!value) return null;
    return Math.round(value.netWpm * 1.15);
  });

  return (
    <MonkeyLayout title="Force Push">
      <section class="info-panel">
        <p>
          Force Push is overspeed training: short bursts at 115–125% of your comfortable baseline. Errors are
          allowed during bursts so you can expose bottlenecks without harsh penalties.
        </p>
      </section>

      <Show
        when={baseline()}
        fallback={
          <section class="info-panel warning">
            <strong>Baseline required.</strong>
            <p>Complete the orientation test first so Force Push can calculate your overspeed target.</p>
            <A href="/orientation" class="btn btn-primary">
              Take orientation test
            </A>
          </section>
        }
      >
        {(value) => (
          <section class="force-push-preview">
            <div class="force-target">
              <span>Your baseline</span>
              <strong>{value().netWpm.toFixed(0)} net wpm</strong>
            </div>
            <div class="force-target accent">
              <span>Burst target (~115%)</span>
              <strong>{targetWpm()} wpm</strong>
            </div>
          </section>
        )}
      </Show>

      <section class="coming-soon">
        <h2>Session builder coming next</h2>
        <p>
          Warm-up, overspeed bursts, recovery intervals, and a post-session weak-pattern report will land in the
          next milestone. For now, use standard mode or orientation to keep building your baseline.
        </p>
        <div class="coming-actions">
          <A href="/type" class="btn btn-primary">
            Standard typing
          </A>
          <A href="/orientation" class="btn btn-ghost">
            Retake orientation
          </A>
        </div>
      </section>
    </MonkeyLayout>
  );
}
