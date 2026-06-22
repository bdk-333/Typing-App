import { For, Show, type JSX } from "solid-js";
import type { TestConfig, TestFormat } from "../lib/typing/words";

const TIME_OPTIONS = [15, 30, 60, 120];
const WORD_OPTIONS = [10, 25, 50, 100];

type TestConfigBarProps = {
  config: TestConfig;
  onFormatChange: (format: TestFormat) => void;
  onTimeChange: (seconds: number) => void;
  onWordCountChange: (count: number) => void;
  onNewTest: () => void;
};

export function TestConfigBar(props: TestConfigBarProps) {
  return (
    <div class="test-config-wrap">
      <div class="test-config">
        <ConfigRow label="format">
          <ConfigButton active={props.config.format === "time"} onClick={() => props.onFormatChange("time")}>
            time
          </ConfigButton>
          <ConfigButton active={props.config.format === "words"} onClick={() => props.onFormatChange("words")}>
            words
          </ConfigButton>
          <ConfigButton active={props.config.format === "quote"} onClick={() => props.onFormatChange("quote")}>
            quote
          </ConfigButton>
        </ConfigRow>

        <Show when={props.config.format === "time"}>
          <ConfigRow label="time">
            <For each={TIME_OPTIONS}>
              {(seconds) => (
                <ConfigButton
                  active={props.config.timeSeconds === seconds}
                  onClick={() => props.onTimeChange(seconds)}
                >
                  {seconds}
                </ConfigButton>
              )}
            </For>
          </ConfigRow>
        </Show>

        <Show when={props.config.format === "words"}>
          <ConfigRow label="words">
            <For each={WORD_OPTIONS}>
              {(count) => (
                <ConfigButton
                  active={props.config.wordCount === count}
                  onClick={() => props.onWordCountChange(count)}
                >
                  {count}
                </ConfigButton>
              )}
            </For>
          </ConfigRow>
        </Show>

        <button type="button" class="btn btn-ghost config-new" onClick={props.onNewTest}>
          new test
        </button>
      </div>
      <p class="config-hint">
        Click the test area to focus · Tab — restart same text · Ctrl+Enter — new test · timer starts on first
        keystroke
      </p>
    </div>
  );
}

function ConfigRow(props: { label: string; children: JSX.Element }) {
  return (
    <div class="config-row">
      <span class="config-label">{props.label}</span>
      <span class="config-separator" aria-hidden="true" />
      <div class="config-options">{props.children}</div>
    </div>
  );
}

function ConfigButton(props: { active?: boolean; onClick: () => void; children: JSX.Element }) {
  return (
    <button type="button" class="config-btn" classList={{ active: props.active }} onClick={props.onClick}>
      {props.children}
    </button>
  );
}

export function createInitialConfig(): TestConfig {
  return { format: "time", timeSeconds: 30, wordCount: 25 };
}
