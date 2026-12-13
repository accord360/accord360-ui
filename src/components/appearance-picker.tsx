"use client";
import { forwardRef, useId, useSyncExternalStore, type ButtonHTMLAttributes } from "react";
import { ChevronDown, Palette } from "lucide-react";
import { useI18n } from "../i18n.js";
import { defaultPalettes, paletteStyle, usePalette, useTheme } from "../theme.js";
import { Button } from "./ui/button.js";
import { NativeSelect, NativeSelectOption } from "./ui/native-select.js";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover.js";

export interface AppearancePickerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

const query = "(prefers-color-scheme: dark)";
function subscribe(listener: () => void) {
  const media = window.matchMedia?.(query);
  media?.addEventListener("change", listener);
  return () => media?.removeEventListener("change", listener);
}

export const AppearancePicker = forwardRef<HTMLButtonElement, AppearancePickerProps>(
  function AppearancePicker({ label, className, ...props }, ref) {
    const { t, locale, direction } = useI18n();
    const { theme, setTheme } = useTheme();
    const { palette, palettes, setPalette } = usePalette();
    const selected = palettes.find((item) => item.id === palette)!;
    const id = useId();
    const systemDark = useSyncExternalStore(
      subscribe,
      () => window.matchMedia?.(query).matches ?? false,
      () => false,
    );
    const dark = theme === "system" ? systemDark : theme === "dark";
    const name = label ?? t("appearance.label");
    const accent = selected === defaultPalettes[0] ? "emerald" : undefined;

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            aria-label={name}
            {...props}
            ref={ref}
            type="button"
            data-default-accent={accent}
            className={["a360-theme-trigger", className].filter(Boolean).join(" ")}
          >
            <Palette size={15} aria-hidden />
            {name}
            <ChevronDown className="a360-appearance-chevron" size={13} aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="a360-theme-popover a360-root"
          lang={locale}
          dir={direction}
          data-accord-theme={theme}
          data-accord-palette={palette}
          data-default-accent={accent}
          style={paletteStyle(selected)}
          align="end"
          sideOffset={8}
          collisionPadding={12}
          aria-label={name}
        >
          <div className="a360-appearance-row">
            <label htmlFor={id + "-mode"}>{t("appearance.darkMode")}</label>
            <button
              id={id + "-mode"}
              type="button"
              role="switch"
              aria-checked={dark}
              onClick={() => setTheme(dark ? "light" : "dark")}
            >
              <span />
            </button>
          </div>
          <div className="a360-appearance-accent">
            <label htmlFor={id + "-accent"}>{t("appearance.accent")}</label>
            <NativeSelect
              id={id + "-accent"}
              value={palette}
              onChange={(event) => setPalette(event.currentTarget.value)}
            >
              {palettes.map((item) => (
                <NativeSelectOption key={item.id} value={item.id}>
                  {defaultPalettes.includes(item)
                    ? t(("palette." + item.id) as "palette.emerald")
                    : item.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </PopoverContent>
      </Popover>
    );
  },
);
