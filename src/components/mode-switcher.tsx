"use client";
import { useI18n } from "../i18n.js";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import { Monitor, Sun, Moon } from "lucide-react";
import { AppearancePicker } from "./appearance-picker.js";
import { useTheme, type Theme } from "../theme.js";
export interface ModeSwitcherProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}
export const ModeSwitcher = forwardRef<HTMLButtonElement, ModeSwitcherProps>(
  function ModeSwitcher({ label, ...props }, ref) {
  const { t } = useI18n();
    const { theme, setTheme } = useTheme();
    return (
      <AppearancePicker
        {...props}
        ref={ref}
        label={label ?? t("appearance.label")}
        title={t("appearance.title")}
        hint={t("appearance.hint")}
        value={theme}
        onValueChange={(value) => setTheme(value as Theme)}
        choices={[
          {
            value: "system",
            label: t("mode.system"),
            preview: <Monitor size={18} aria-hidden />,
          },
          {
            value: "light",
            label: t("mode.light"),
            preview: <Sun size={18} aria-hidden />,
          },
          {
            value: "dark",
            label: t("mode.dark"),
            preview: <Moon size={18} aria-hidden />,
          },
        ]}
      />
    );
  },
);
