"use client";
import { useI18n } from "../i18n.js";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { AppearancePicker } from "./appearance-picker.js";
import { usePalette, defaultPalettes } from "../theme.js";
export interface ThemeSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}
export const ThemeSwitcher = forwardRef<HTMLButtonElement, ThemeSwitcherProps>(
  function ThemeSwitcher({ label, ...props }, ref) {
  const { t } = useI18n();
    const { palette, palettes, setPalette } = usePalette();
    return (
      <AppearancePicker
        {...props}
        ref={ref}
        label={label ?? t("palette.label")}
        title={t("palette.label")}
        hint={t("palette.hint")}
        value={palette}
        onValueChange={setPalette}
        choices={palettes.map((p) => ({
          value: p.id,
          label: defaultPalettes.includes(p) ? t(("palette." + p.id) as "palette.emerald") : p.label,
          preview: (
            <span className="a360-palette-swatches" aria-hidden>
              <span style={{ background: p.light.primary }} />
              <span style={{ background: p.light.secondary }} />
            </span>
          ),
        }))}
      />
    );
  },
);
