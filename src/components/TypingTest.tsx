import { For, Show, createEffect, createMemo, createSignal, onCleanup } from "solid-js";
import { formatClockTime } from "../lib/formatTime";
import { useSettings } from "../lib/settings";
import { calculateMetrics } from "../lib/typing/metrics";
import { extendTextIfNeeded, initialTimedText } from "../lib/typing/textStream";
import { resolveTargetWpm, shadowCursorIndex } from "../lib/typing/targetSpeed";
import { tokenizeWords } from "../lib/typing/wordTokens";

export type TypingTestProps = {
  target: string;
  resetKey?: number | string;
  modeLabel?: string;
  timeLimitSeconds?: number;
  infiniteWords?: boolean;
  onComplete?: (payload: {
    typed: string;
    elapsedSeconds: number;
    metrics: ReturnType<typeof calculateMetrics>;
  }) => void;
  onNewTest?: () => void;
};

export function TypingTest(props: TypingTestProps) {
  const { settings } = useSettings();
  const [typed, setTyped] = createSignal("");
  const [displayText, setDisplayText] = createSignal(props.target);
  const [startedAt, setStartedAt] = createSignal<number | null>(null);
  const [now, setNow] = createSignal(Date.now());
  const [saved, setSaved] = createSignal(false);
  const [isFocused, setIsFocused] = createSignal(false);

  let inputRef: HTMLInputElement | undefined;
  let wordsRef: HTMLDivElement | undefined;

  const isTimed = () => Boolean(props.timeLimitSeconds);
  const isInfinite = () => props.infiniteWords ?? isTimed();
  const wordTokens = createMemo(() => tokenizeWords(displayText()));

  const elapsedSeconds = createMemo(() => {
    const start = startedAt();
    if (!start) return 0;
    return Math.max((now() - start) / 1000, 0);
  });

  const timeRemaining = createMemo(() => {
    const limit = props.timeLimitSeconds;
    if (!limit) return null;
    return Math.max(limit - elapsedSeconds(), 0);
  });

  const isTimeUp = createMemo(() => timeRemaining() !== null && timeRemaining()! <= 0);
  const isComplete = createMemo(() => {
    if (isTimeUp()) return true;
    if (isInfinite()) return false;
    return typed().length >= displayText().length;
  });
  const isActive = createMemo(() => typed().length > 0 && !isComplete());
  const metrics = createMemo(() => calculateMetrics(typed(), displayText(), elapsedSeconds()));
  const needsFocus = createMemo(() => !isFocused() && !isComplete());

  const targetWpm = createMemo(() => resolveTargetWpm(settings()));
  const shadowIndex = createMemo(() => {
    if (!settings().showShadowCursor || !startedAt()) return -1;
    return shadowCursorIndex(elapsedSeconds(), targetWpm());
  });
  const paceDelta = createMemo(() => typed().length - shadowIndex());

  const shouldFade = createMemo(() => settings().zenMode && isActive() && !isTimed());

  createEffect(() => {
    props.target;
    props.resetKey;
    setDisplayText(isInfinite() ? initialTimedText() : props.target);
    setTyped("");
    setStartedAt(null);
    setNow(Date.now());
    setSaved(false);
    setIsFocused(false);
    queueMicrotask(() => {
      if (wordsRef) wordsRef.scrollTop = 0;
      if (wordsRef) wordsRef.scrollLeft = 0;
    });
  });

  createEffect(() => {
    if (!isInfinite()) return;
    const next = extendTextIfNeeded(displayText(), typed().length);
    if (next !== displayText()) setDisplayText(next);
  });

  createEffect(() => {
    typed().length;
    displayText();
    settings().textLayout;
    requestAnimationFrame(() => requestAnimationFrame(updateScrollPosition));
  });

  function getScrollTarget(): HTMLElement | undefined {
    const viewport = wordsRef;
    if (!viewport) return undefined;

    const current = viewport.querySelector(".char.current") as HTMLSpanElement | null;
    if (current) return current;

    return viewport.querySelector(".caret-anchor") as HTMLSpanElement | null ?? undefined;
  }

  function updateScrollPosition() {
    const viewport = wordsRef;
    const active = getScrollTarget();
    if (!viewport || !active) return;

    active.scrollIntoView({
      block: settings().textLayout === "line" ? "nearest" : "center",
      inline: settings().textLayout === "line" ? "center" : "nearest",
      behavior: "auto",
    });
  }

  const timer = window.setInterval(() => {
    if (startedAt() && !isComplete()) setNow(Date.now());
  }, 50);

  onCleanup(() => window.clearInterval(timer));

  createEffect(() => {
    if (!isComplete() || !startedAt() || saved()) return;
    setSaved(true);
    props.onComplete?.({
      typed: typed(),
      elapsedSeconds: elapsedSeconds(),
      metrics: metrics(),
    });
  });

  function charState(index: number) {
    const typedCharacter = typed()[index];
    const expected = displayText()[index];
    if (typedCharacter === undefined) return "pending";
    return typedCharacter === expected ? "correct" : "error";
  }

  function handleInput(value: string) {
    if (isComplete() || !isFocused()) return;
    if (!startedAt()) setStartedAt(Date.now());

    if (isInfinite()) {
      let text = displayText();
      if (value.length + 30 >= text.length) {
        const extended = extendTextIfNeeded(text, Math.max(value.length, text.length - 1));
        if (extended !== text) setDisplayText(extended);
      }
      setTyped(value);
      queueMicrotask(updateScrollPosition);
      return;
    }

    setTyped(value.slice(0, displayText().length));
  }

  const showCaretAnchor = createMemo(() => typed().length >= displayText().length);
  const caretAtIndex = createMemo(() => typed().length);

  function isCaretIndex(index: number) {
    return !showCaretAnchor() && caretAtIndex() === index;
  }

  function restartSameText() {
    setTyped("");
    setStartedAt(null);
    setNow(Date.now());
    setSaved(false);
    if (wordsRef) {
      wordsRef.scrollTop = 0;
      wordsRef.scrollLeft = 0;
    }
    inputRef?.focus();
  }

  function triggerNewTest() {
    props.onNewTest?.();
  }

  function focusInput() {
    inputRef?.focus();
  }

  return (
    <div class="typing-test" classList={{ "needs-focus": needsFocus() }} onClick={focusInput}>
      <Show when={settings().showLiveStats}>
        <div class="live-stats" classList={{ faded: shouldFade() }}>
          <Stat label="wpm" value={metrics().rawWpm.toFixed(0)} />
          <Stat label="acc" value={`${metrics().accuracy.toFixed(0)}%`} />
          <Show
            when={timeRemaining() !== null}
            fallback={<Stat label="time" value={formatClockTime(elapsedSeconds())} />}
          >
            <Stat label="time" value={formatClockTime(timeRemaining()!)} highlight />
          </Show>
          <Show when={settings().showShadowCursor && startedAt() && !isComplete()}>
            <Stat
              label="pace"
              value={paceDelta() >= 0 ? `+${paceDelta()}` : String(paceDelta())}
              tone={paceDelta() >= 0 ? "ahead" : "behind"}
            />
          </Show>
        </div>
      </Show>

      <input
        ref={inputRef}
        class="hidden-input"
        value={typed()}
        autocomplete="off"
        autocapitalize="off"
        spellcheck={false}
        aria-label="Typing input"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onInput={(event) => handleInput(event.currentTarget.value)}
        onPaste={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key === "Tab") {
            event.preventDefault();
            restartSameText();
          }
          if (event.key === "Enter" && event.ctrlKey) {
            event.preventDefault();
            triggerNewTest();
          }
        }}
      />

      <div class="words-shell" classList={{ blurred: needsFocus() }}>
        <div
          ref={wordsRef}
          class="words-viewport"
          classList={{ "is-line-layout": settings().textLayout === "line" }}
        >
          <div
            class="words"
            classList={{
              "layout-paragraph": settings().textLayout === "paragraph",
              "layout-line": settings().textLayout === "line",
            }}
            aria-live="polite"
          >
            <For each={wordTokens()}>
              {(token) => (
                <span class="word">
                  <For each={[...token.text]}>
                    {(character, charIndex) => {
                      const index = token.startIndex + charIndex();
                      return (
                        <CharSpan
                          character={character}
                          state={charState(index)}
                          isCurrent={isCaretIndex(index)}
                          isShadow={shadowIndex() === index}
                        />
                      );
                    }}
                  </For>
                  <Show when={token.spaceAfter}>
                    <CharSpan
                      character=" "
                      state={charState(token.startIndex + token.text.length)}
                      isCurrent={isCaretIndex(token.startIndex + token.text.length)}
                      isShadow={shadowIndex() === token.startIndex + token.text.length}
                    />
                  </Show>
                </span>
              )}
            </For>
            <Show when={showCaretAnchor()}>
              <span
                class="char current caret-anchor"
                classList={{
                  "caret-block": settings().caretStyle === "block",
                  "caret-outline": settings().caretStyle === "outline",
                }}
              >
                {"\u200b"}
                <Show when={settings().caretStyle === "line"}>
                  <span class="caret-line" />
                </Show>
              </span>
            </Show>
          </div>
        </div>

        <Show when={needsFocus()}>
          <div class="focus-overlay">
            <strong>Click anywhere to focus</strong>
            <span>Typing won't start until the test area is focused.</span>
          </div>
        </Show>
      </div>

      <Show when={isFocused() && !startedAt() && !isComplete()}>
        <p class="typing-hint">
          {props.modeLabel ? `${props.modeLabel} · ` : ""}
          Timer starts on your first keystroke. Tab — restart · Ctrl+Enter — new test.
          <Show when={settings().showShadowCursor}>
            {" "}
            Shadow cursor races at {targetWpm()} wpm.
          </Show>
        </p>
      </Show>

      <Show when={isComplete()}>
        <div class="result-banner">
          <div>
            <strong>{isTimeUp() ? "Time's up" : "Complete"}</strong>
            <span>
              {metrics().rawWpm.toFixed(0)} wpm · {metrics().netWpm.toFixed(0)} net ·{" "}
              {metrics().accuracy.toFixed(1)}% acc
              <Show when={settings().showShadowCursor}>
                {" "}
                · pace {paceDelta() >= 0 ? `+${paceDelta()}` : paceDelta()} chars vs target
              </Show>
            </span>
          </div>
          <div class="result-actions">
            <button type="button" class="btn btn-ghost" onClick={restartSameText}>
              Restart
            </button>
            <button type="button" class="btn btn-primary" onClick={triggerNewTest}>
              New test
            </button>
          </div>
        </div>
      </Show>
    </div>
  );
}

function CharSpan(props: {
  character: string;
  state: string;
  isCurrent: boolean;
  isShadow: boolean;
}) {
  const { settings } = useSettings();

  return (
    <span
      class={`char ${props.state}`}
      classList={{
        current: props.isCurrent,
        shadow: props.isShadow && settings().showShadowCursor,
        "caret-block": props.isCurrent && settings().caretStyle === "block",
        "caret-outline": props.isCurrent && settings().caretStyle === "outline",
      }}
    >
      {props.character === " " ? "\u00a0" : props.character}
      <Show when={props.isCurrent && settings().caretStyle === "line"}>
        <span class="caret-line" />
      </Show>
      <Show when={props.isShadow && settings().showShadowCursor && !props.isCurrent}>
        <span class="shadow-marker" aria-hidden="true" />
      </Show>
    </span>
  );
}

function Stat(props: { label: string; value: string; highlight?: boolean; tone?: "ahead" | "behind" }) {
  return (
    <div
      class="live-stat"
      classList={{
        highlight: props.highlight,
        ahead: props.tone === "ahead",
        behind: props.tone === "behind",
      }}
    >
      <span>{props.value}</span>
      <small>{props.label}</small>
    </div>
  );
}
