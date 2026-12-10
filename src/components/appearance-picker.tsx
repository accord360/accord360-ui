"use client";
import { useI18n } from "../i18n.js";
import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { Popover, PopoverTrigger, PopoverContent } from "./ui/popover.js";
import { Button as RegistryButton } from "./ui/button.js";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group.js";
import { useTheme, usePalette, paletteStyle } from "../theme.js";
export interface AppearancePickerProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "value" | "onChange"
> {
  label: string;
  title: string;
  hint: string;
  value: string;
  choices: { value: string; label: string; preview?: ReactNode }[];
  onValueChange: (value: string) => void;
}
export const AppearancePicker = forwardRef<
  HTMLButtonElement,
  AppearancePickerProps
>(function AppearancePicker(
  { label, title, hint, value, choices, onValueChange, className, ...props },
  ref,
) {
  const { t, locale, direction } = useI18n();
  const { theme } = useTheme();
  const { palette, palettes } = usePalette();
  const selected = palettes.find((p) => p.id === palette)!;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <RegistryButton
          {...props}
          ref={ref}
          type="button"
          className={["a360-theme-trigger", className]
            .filter(Boolean)
            .join(" ")}
          aria-label={label}
        >
          <span aria-hidden="true">◐</span>
          <span>{label}</span>
          <span aria-hidden="true">⌄</span>
        </RegistryButton>
      </PopoverTrigger>
      <PopoverContent
        className="a360-theme-popover a360-root"
        lang={locale}
        dir={direction}
        data-accord-theme={theme}
        data-accord-palette={palette}
        style={paletteStyle(selected)}
        sideOffset={8}
        align="center"
        collisionPadding={12}
        aria-label={title}
      >
        <p className="a360-theme-title">{title}</p>
        <RadioGroup
          className="a360-theme-modes"
          value={value}
          onValueChange={onValueChange}
          aria-label={title}
          onKeyDown={(event) => {
            const index = choices.findIndex((c) => c.value === value),
              length = choices.length;
            const next =
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? length - 1
                  : (event.key === "ArrowDown" || event.key === (direction === "rtl" ? "ArrowLeft" : "ArrowRight"))
                    ? (index + 1) % length
                    : (event.key === "ArrowUp" || event.key === (direction === "rtl" ? "ArrowRight" : "ArrowLeft"))
                      ? (index + length - 1) % length
                      : null;
            if (next !== null) {
              event.preventDefault();
              onValueChange(choices[next].value);
              event.currentTarget
                .querySelector<HTMLButtonElement>(
                  `[value="${choices[next].value}"]`,
                )
                ?.focus();
            }
          }}
        >
          {choices.map((choice) => (
            <label key={choice.value} className="a360-theme-choice">
              <RadioGroupItem
                value={choice.value}
                aria-label={choice.label}
                className="a360-theme-mode"
              />
              <span className="a360-theme-mode-content">
                {choice.preview}
                <span>{choice.label}</span>
              </span>
            </label>
          ))}
        </RadioGroup>
        <p className="a360-theme-hint">{hint}</p>
        <PopoverPrimitive.Close asChild>
          <RegistryButton
            className="a360-theme-close"
            aria-label={t("appearance.close")}
          >
            {t("close")}
          </RegistryButton>
        </PopoverPrimitive.Close>
      </PopoverContent>
    </Popover>
  );
});
