"use client";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { AppearancePicker } from "./appearance-picker.js";
import { usePalette } from "../theme.js";
export interface ThemeSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}
export const ThemeSwitcher = forwardRef<HTMLButtonElement, ThemeSwitcherProps>(
  function ThemeSwitcher({ label = "Color palette", ...props }, ref) {
    const { palette, palettes, setPalette } = usePalette();
    return (
      <AppearancePicker
        {...props}
        ref={ref}
        label={label}
        title="Color palette"
        hint="Primary and secondary accents. Light/dark mode stays unchanged."
        value={palette}
        onValueChange={setPalette}
        choices={palettes.map((p) => ({
          value: p.id,
          label: p.label,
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
