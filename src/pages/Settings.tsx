import { For } from "solid-js";
import { MonkeyLayout } from "../components/MonkeyLayout";
import { THEMES } from "../lib/themes";
import { useSettings, type CaretStyle, type FontSize, type TextLayout } from "../lib/settings";

export function SettingsPage() {
  const { settings, update } = useSettings();

  return (
    <MonkeyLayout title="Settings">
      <section class="settings-grid">
        <article class="settings-card">
          <h2>Theme</h2>
          <p>Semantic CSS variables — swap instantly without reload.</p>
          <div class="settings-options">
            <For each={THEMES}>
              {(theme, index) => (
                <button
                  type="button"
                  class="theme-swatch"
                  classList={{ active: settings().themeIndex === index() }}
                  onClick={() => update({ themeIndex: index() })}
                >
                  <span
                    class="swatch-preview"
                    style={{
                      background: theme.bgColor,
                      "border-color": theme.accentColor,
                      color: theme.mainColor,
                    }}
                  >
                    Aa
                  </span>
                  {theme.name}
                </button>
              )}
            </For>
          </div>
        </article>

        <article class="settings-card">
          <h2>Typing appearance</h2>
          <p>Customize the test surface layout and caret.</p>

          <div class="settings-control">
            <span class="settings-control-label">Font size</span>
            <div class="settings-select-wrap">
              <select
                class="settings-select"
                value={settings().fontSize}
                onInput={(event) => update({ fontSize: event.currentTarget.value as FontSize })}
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
          </div>

          <div class="settings-control">
            <span class="settings-control-label">Caret style</span>
            <div class="settings-select-wrap">
              <select
                class="settings-select"
                value={settings().caretStyle}
                onInput={(event) => update({ caretStyle: event.currentTarget.value as CaretStyle })}
              >
                <option value="line">Line</option>
                <option value="block">Block</option>
                <option value="outline">Outline</option>
              </select>
            </div>
          </div>

          <div class="settings-control">
            <span class="settings-control-label">Word layout</span>
            <div class="settings-select-wrap">
              <select
                class="settings-select"
                value={settings().textLayout}
                onInput={(event) => update({ textLayout: event.currentTarget.value as TextLayout })}
              >
                <option value="paragraph">Paragraph — wrapped lines</option>
                <option value="line">Line — single horizontal row</option>
              </select>
            </div>
          </div>
        </article>

        <article class="settings-card">
          <h2>Target speed</h2>
          <p>Shadow cursor races ahead at this speed — stay in front to win the pace battle.</p>

          <div class="settings-control settings-control-toggle">
            <span class="settings-control-label">Show shadow cursor</span>
            <label class="settings-switch">
              <input
                type="checkbox"
                checked={settings().showShadowCursor}
                onInput={(event) => update({ showShadowCursor: event.currentTarget.checked })}
              />
              <span class="settings-switch-ui" />
            </label>
          </div>

          <div class="settings-control settings-control-toggle">
            <span class="settings-control-label">Use orientation baseline</span>
            <label class="settings-switch">
              <input
                type="checkbox"
                checked={settings().useBaselineForTarget}
                onInput={(event) => update({ useBaselineForTarget: event.currentTarget.checked })}
              />
              <span class="settings-switch-ui" />
            </label>
          </div>

          <div class="settings-control">
            <span class="settings-control-label">Custom target WPM</span>
            <input
              class="settings-input"
              type="number"
              min={10}
              max={300}
              value={settings().targetWpm}
              disabled={settings().useBaselineForTarget}
              onInput={(event) => update({ targetWpm: Number(event.currentTarget.value) || 60 })}
            />
          </div>
        </article>

        <article class="settings-card">
          <h2>Behavior</h2>
          <p>Control zen mode and live stats visibility.</p>

          <div class="settings-control settings-control-toggle">
            <span class="settings-control-label">Zen mode</span>
            <label class="settings-switch">
              <input
                type="checkbox"
                checked={settings().zenMode}
                onInput={(event) => update({ zenMode: event.currentTarget.checked })}
              />
              <span class="settings-switch-ui" />
            </label>
          </div>
          <p class="settings-control-note">Fade stats while typing (timer always stays visible in timed tests).</p>

          <div class="settings-control settings-control-toggle">
            <span class="settings-control-label">Show live stats</span>
            <label class="settings-switch">
              <input
                type="checkbox"
                checked={settings().showLiveStats}
                onInput={(event) => update({ showLiveStats: event.currentTarget.checked })}
              />
              <span class="settings-switch-ui" />
            </label>
          </div>
        </article>
      </section>
    </MonkeyLayout>
  );
}
