"use client";
import { useI18n } from "../i18n.js";
import { forwardRef, useEffect, useState } from "react";
import type { HTMLAttributes } from "react";
import {
  ThemeContext,
  isTheme,
  type Theme,
  PaletteContext,
  defaultPalettes,
  validPalettes,
  paletteStyle,
  type ThemePalette,
} from "../theme.js";
export interface ThemeRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlled preference. Pair with onThemeChange to allow switching. */
  theme?: Theme;
  defaultTheme?: Theme;
  onThemeChange?: (theme: Theme) => void;
  /** Opt-in localStorage key for uncontrolled roots. Read after hydration. */
  storageKey?: string;
  palettes?: ThemePalette[];
  palette?: string;
  defaultPalette?: string;
  paletteStorageKey?: string;
  onPaletteChange?: (id: string) => void;
}

/** Scope tokens and base typography without changing the host document. */
export const ThemeRoot = forwardRef<HTMLDivElement, ThemeRootProps>(
  function ThemeRoot(
    {
      theme: controlledTheme,
      defaultTheme = "system",
      onThemeChange,
      storageKey,
      palettes = defaultPalettes,
      palette: controlledPalette,
      defaultPalette = "emerald",
      paletteStorageKey,
      onPaletteChange,
      style,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const {locale,direction}=useI18n();
    const [preference, setPreference] = useState(defaultTheme);
    const theme = controlledTheme ?? preference;
    if (!validPalettes(palettes))
      throw Error(
        "Palette configuration requires unique ids and seven valid hex tokens per light/dark palette.",
      );
    const [palettePreference, setPalettePreference] = useState(defaultPalette);
    const selectedPalette =
      palettes.find((p) => p.id === (controlledPalette ?? palettePreference)) ||
      palettes[0];
    const palette = selectedPalette.id;
    useEffect(() => {
      if (controlledPalette !== undefined || !paletteStorageKey) return;
      try {
        const value = window.localStorage.getItem(paletteStorageKey);
        if (palettes.some((p) => p.id === value)) setPalettePreference(value!);
      } catch {}
    }, [controlledPalette, paletteStorageKey, palettes]);
    function setPalette(id: string) {
      if (!palettes.some((p) => p.id === id)) return;
      if (controlledPalette === undefined) {
        setPalettePreference(id);
        if (paletteStorageKey) {
          try {
            window.localStorage.setItem(paletteStorageKey, id);
          } catch {}
        }
      }
      onPaletteChange?.(id);
    }
    useEffect(() => {
      if (controlledTheme !== undefined || !storageKey) return;
      try {
        const stored = window.localStorage.getItem(storageKey);
        if (isTheme(stored)) setPreference(stored);
      } catch {
        /* Storage may be unavailable; the in-memory preference still works. */
      }
    }, [controlledTheme, storageKey]);
    function setTheme(next: Theme) {
      if (controlledTheme === undefined) {
        setPreference(next);
        if (storageKey) {
          try {
            window.localStorage.setItem(storageKey, next);
          } catch {
            /* Keep switching usable. */
          }
        }
      }
      onThemeChange?.(next);
    }
    return (
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <PaletteContext.Provider value={{ palette, setPalette, palettes }}>
          <div
            lang={locale}
            dir={direction}
            {...props}
            style={{ ...paletteStyle(selectedPalette), ...style }}
            data-accord-palette={palette}
            ref={ref}
            data-accord-theme={theme}
            className={["a360-root", className].filter(Boolean).join(" ")}
          >
            {children}
          </div>
        </PaletteContext.Provider>
      </ThemeContext.Provider>
    );
  },
);
