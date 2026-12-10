"use client";
import {useI18n} from "../i18n.js";
import { useTheme, usePalette, paletteStyle } from "../theme.js";
/** Forward scoped appearance to content rendered in a registry portal. */
export function useThemeAttributes() {
  const {locale,direction}=useI18n();
  const { theme } = useTheme();
  const { palette, palettes } = usePalette();
  return {
    lang: locale,
    dir: direction,
    className: "a360-root",
    "data-accord-theme": theme,
    "data-accord-palette": palette,
    style: paletteStyle(palettes.find((item) => item.id === palette)!),
  };
}
