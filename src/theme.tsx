"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
export type Theme = "light" | "dark" | "system";
export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}
export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined,
);
export const isTheme = (value: unknown): value is Theme =>
  value === "light" || value === "dark" || value === "system";
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context)
    throw Error(
      "useTheme and appearance controls require a ThemeRoot ancestor.",
    );
  return context;
}

export interface PaletteColors {
  primary: string;
  primaryForeground: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  secondaryForeground: string;
  secondarySoft: string;
}
export interface ThemePalette {
  id: string;
  label: string;
  light: PaletteColors;
  dark: PaletteColors;
}
export const defaultPalettes: ThemePalette[] = [
  {
    id: "emerald",
    label: "Emerald",
    light: {
      primary: "#176342",
      primaryHover: "#104c32",
      primaryForeground: "#ffffff",
      primarySoft: "#e1f1e7",
      secondary: "#19251e",
      secondaryForeground: "#ffffff",
      secondarySoft: "#ffffff",
    },
    dark: {
      primary: "#7addaa",
      primaryHover: "#a1e9c3",
      primaryForeground: "#10251a",
      primarySoft: "#203e2e",
      secondary: "#edf4ef",
      secondaryForeground: "#18221c",
      secondarySoft: "#18221c",
    },
  },
  {
    id: "indigo",
    label: "Indigo and cyan",
    light: {
      primary: "#4338ca",
      primaryHover: "#3730a3",
      primaryForeground: "#ffffff",
      primarySoft: "#eef2ff",
      secondary: "#0e7490",
      secondaryForeground: "#ffffff",
      secondarySoft: "#ecfeff",
    },
    dark: {
      primary: "#a5b4fc",
      primaryHover: "#c7d2fe",
      primaryForeground: "#1e1b4b",
      primarySoft: "#312e81",
      secondary: "#67e8f9",
      secondaryForeground: "#083344",
      secondarySoft: "#164e63",
    },
  },
{
  "id": "amber",
  "label": "Amber",
  "light": {
    "primary": "#92400e",
    "primaryHover": "#78350f",
    "primaryForeground": "#ffffff",
    "primarySoft": "#fffbeb",
    "secondary": "#78350f",
    "secondaryForeground": "#ffffff",
    "secondarySoft": "#fffbeb"
  },
  "dark": {
    "primary": "#fcd34d",
    "primaryHover": "#fde68a",
    "primaryForeground": "#451a03",
    "primarySoft": "#451a03",
    "secondary": "#fde68a",
    "secondaryForeground": "#451a03",
    "secondarySoft": "#451a03"
  }
},
{
  "id": "slate",
  "label": "Slate",
  "light": {
    "primary": "#334155",
    "primaryHover": "#1e293b",
    "primaryForeground": "#ffffff",
    "primarySoft": "#f1f5f9",
    "secondary": "#475569",
    "secondaryForeground": "#ffffff",
    "secondarySoft": "#f8fafc"
  },
  "dark": {
    "primary": "#cbd5e1",
    "primaryHover": "#e2e8f0",
    "primaryForeground": "#0f172a",
    "primarySoft": "#1e293b",
    "secondary": "#e2e8f0",
    "secondaryForeground": "#0f172a",
    "secondarySoft": "#1e293b"
  }
},
];
export interface PaletteContextValue {
  palette: string;
  palettes: ThemePalette[];
  setPalette: (id: string) => void;
}
export const PaletteContext = createContext<PaletteContextValue | undefined>(
  undefined,
);
export function usePalette(): PaletteContextValue {
  const context = useContext(PaletteContext);
  if (!context) throw Error("Palette controls require a ThemeRoot ancestor.");
  return context;
}
export function validPalettes(palettes: ThemePalette[]) {
  return (
    palettes.length > 0 &&
    new Set(palettes.map((p) => p.id)).size === palettes.length &&
    palettes.every(
      (p) =>
        /^[a-z0-9-]+$/.test(p.id) &&
        !!p.label &&
        [p.light, p.dark].every(
          (colors) =>
            Object.values(colors).length === 7 &&
            Object.values(colors).every((value) =>
              /^#[0-9a-f]{6}$/i.test(value),
            ),
        ),
    )
  );
}
export function paletteStyle(
  palette: ThemePalette,
): import("react").CSSProperties {
  const styles: Record<string, string> = {};
  for (const mode of ["light", "dark"] as const)
    for (const [key, value] of Object.entries(palette[mode]))
      styles[
        "--a360-palette-" +
          key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) +
          "-" +
          mode
      ] = value;
  return styles as import("react").CSSProperties;
}

// Accord360 Cloud Palette B, with darker teal for text on light surfaces.
export const productPalettes: ThemePalette[] = [
  {
    id: "accord360",
    label: "Accord360",
    light: {
      primary: "#305BF5",
      primaryForeground: "#FFFFFF",
      primaryHover: "#2448CF",
      primarySoft: "#E9EFFF",
      secondary: "#00796D",
      secondaryForeground: "#FFFFFF",
      secondarySoft: "#DCF9F6",
    },
    dark: {
      primary: "#7297FF",
      primaryForeground: "#06132B",
      primaryHover: "#B6D6FF",
      primarySoft: "#10264A",
      secondary: "#22DFCC",
      secondaryForeground: "#10264A",
      secondarySoft: "#103942",
    },
  },
  ...defaultPalettes,
];


function subscribeScheme(notify: () => void) {
  if (!window.matchMedia) return () => {};
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export function useDarkArtwork() {
  const { theme } = useTheme();
  const systemDark = useSyncExternalStore(
    subscribeScheme,
    () => window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false,
    () => false,
  );
  return theme === "dark" || (theme === "system" && systemDark);
}
