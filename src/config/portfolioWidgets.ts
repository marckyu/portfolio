export type ThemeId = "cyan-violet" | "neon-emerald" | "sunset-rose";
export type DensityMode = "compact" | "detailed";
export type DimmingMode = "clear" | "balanced" | "contrast";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    bg: string;
    glassBg: string;
    glassBorder: string;
    text: string;
    textMuted: string;
  };
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  "cyan-violet": {
    id: "cyan-violet",
    name: "Slate",
    colors: {
      primary: "#9db8d9",
      secondary: "#c7b299",
      bg: "#111214",
      glassBg: "rgba(22, 26, 35, 0.92)",
      glassBorder: "rgba(255, 255, 255, 0.1)",
      text: "#ece9e2",
      textMuted: "#a9adb8",
    },
  },
  "neon-emerald": {
    id: "neon-emerald",
    name: "Moss",
    colors: {
      primary: "#9bbf9f",
      secondary: "#d1c58f",
      bg: "#0f1512",
      glassBg: "rgba(20, 28, 24, 0.92)",
      glassBorder: "rgba(155, 191, 159, 0.2)",
      text: "#e8ece6",
      textMuted: "#a3b5a7",
    },
  },
  "sunset-rose": {
    id: "sunset-rose",
    name: "Clay",
    colors: {
      primary: "#d9a08f",
      secondary: "#e0c08a",
      bg: "#171211",
      glassBg: "rgba(30, 23, 21, 0.92)",
      glassBorder: "rgba(217, 160, 143, 0.2)",
      text: "#f0e8e4",
      textMuted: "#bfa9a1",
    },
  },
};

export const DIMMING_PRESETS: Record<DimmingMode, string> = {
  clear: "rgba(0,0,0,0.15)",
  balanced: "rgba(8,10,14,0.55)",
  contrast: "rgba(8,10,14,0.85)",
};
