export type ThemeId = "cyan" | "emerald" | "rose";
export type DensityMode = "compact" | "detailed";
export type DimmingMode = "clear" | "balanced" | "contrast";

export interface M3Theme {
  id: ThemeId;
  name: string;
  primary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  tertiary: string;
}

export const M3_THEMES: Record<ThemeId, M3Theme> = {
  cyan: {
    id: "cyan",
    name: "Slate",
    primary: "#9db8d9",
    primaryContainer: "rgba(157, 184, 217, 0.14)",
    onPrimaryContainer: "#d6e2f1",
    tertiary: "#c7b299",
  },
  emerald: {
    id: "emerald",
    name: "Moss",
    primary: "#9bbf9f",
    primaryContainer: "rgba(155, 191, 159, 0.14)",
    onPrimaryContainer: "#d3e6d5",
    tertiary: "#d1c58f",
  },
  rose: {
    id: "rose",
    name: "Clay",
    primary: "#d9a08f",
    primaryContainer: "rgba(217, 160, 143, 0.14)",
    onPrimaryContainer: "#f2d6cc",
    tertiary: "#e0c08a",
  },
};

export const M3_DIMMING: Record<DimmingMode, string> = {
  clear: "rgba(13, 15, 20, 0.2)",
  balanced: "rgba(13, 15, 20, 0.6)",
  contrast: "rgba(13, 15, 20, 0.9)",
};