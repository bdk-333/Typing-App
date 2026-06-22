export type Theme = {
  name: string;
  bgColor: string;
  mainColor: string;
  caretColor: string;
  subColor: string;
  errorColor: string;
  panelBgColor: string;
  accentColor: string;
};

export const THEMES: Theme[] = [
  {
    name: "Catppuccin",
    bgColor: "#1e1e2e",
    mainColor: "#cdd6f4",
    caretColor: "#f5c2e7",
    subColor: "#6c7086",
    errorColor: "#f38ba8",
    panelBgColor: "#181825",
    accentColor: "#89b4fa",
  },
  {
    name: "Nord",
    bgColor: "#2e3440",
    mainColor: "#eceff4",
    caretColor: "#88c0d0",
    subColor: "#7b8798",
    errorColor: "#bf616a",
    panelBgColor: "#242933",
    accentColor: "#a3be8c",
  },
  {
    name: "Dracula",
    bgColor: "#282a36",
    mainColor: "#f8f8f2",
    caretColor: "#ff79c6",
    subColor: "#6272a4",
    errorColor: "#ff5555",
    panelBgColor: "#1f2130",
    accentColor: "#bd93f9",
  },
];

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.style.setProperty("--bg-color", theme.bgColor);
  root.style.setProperty("--main-color", theme.mainColor);
  root.style.setProperty("--caret-color", theme.caretColor);
  root.style.setProperty("--sub-color", theme.subColor);
  root.style.setProperty("--error-color", theme.errorColor);
  root.style.setProperty("--panel-bg-color", theme.panelBgColor);
  root.style.setProperty("--accent-color", theme.accentColor);
}
