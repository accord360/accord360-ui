"use client";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { Monitor, Sun, Moon } from "lucide-react";
import { AppearancePicker } from "./appearance-picker.js";
import { useTheme, type Theme } from "../theme.js";
export interface ModeSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}
export const ModeSwitcher = forwardRef<HTMLButtonElement, ModeSwitcherProps>(
  function ModeSwitcher({ label = "Appearance", ...props }, ref) {
    const { theme, setTheme } = useTheme();
    return (
      <AppearancePicker
        {...props}
        ref={ref}
        label={label}
        title="Color mode"
        hint="System follows your device appearance."
        value={theme}
        onValueChange={(value) => setTheme(value as Theme)}
        choices={[
          {
            value: "system",
            label: "System",
            preview: <Monitor size={18} aria-hidden />,
          },
          {
            value: "light",
            label: "Light",
            preview: <Sun size={18} aria-hidden />,
          },
          {
            value: "dark",
            label: "Dark",
            preview: <Moon size={18} aria-hidden />,
          },
        ]}
      />
    );
  },
);
