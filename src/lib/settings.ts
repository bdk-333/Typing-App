import { createSignal, createEffect } from "solid-js";
import { THEMES, applyTheme, type Theme } from "./themes";

export type FontSize = "small" | "medium" | "large";
export type CaretStyle = "line" | "block" | "outline";
export type TextLayout = "paragraph" | "line";

export type UserSettings = {
  themeIndex: number;
  fontSize: FontSize;
  caretStyle: CaretStyle;
  textLayout: TextLayout;
  zenMode: boolean;
  showLiveStats: boolean;
  showShadowCursor: boolean;
  targetWpm: number;
  useBaselineForTarget: boolean;
};

const STORAGE_KEY = "ngtt.settings";

const DEFAULT_SETTINGS: UserSettings = {
  themeIndex: 0,
  fontSize: "medium",
  caretStyle: "line",
  textLayout: "paragraph",
  zenMode: true,
  showLiveStats: true,
  showShadowCursor: true,
  targetWpm: 60,
  useBaselineForTarget: true,
};

function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(settings: UserSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

const [settings, setSettingsInternal] = createSignal<UserSettings>(loadSettings());

export function useSettings() {
  createEffect(() => {
    const s = settings();
    saveSettings(s);
    applyTheme(THEMES[s.themeIndex] ?? THEMES[0]);
    document.documentElement.dataset.fontSize = s.fontSize;
    document.documentElement.dataset.caretStyle = s.caretStyle;
    document.documentElement.dataset.textLayout = s.textLayout;
  });

  function update(partial: Partial<UserSettings>) {
    setSettingsInternal((current) => ({ ...current, ...partial }));
  }

  function activeTheme(): Theme {
    const index = settings().themeIndex;
    return THEMES[index] ?? THEMES[0];
  }

  return { settings, update, activeTheme };
}
