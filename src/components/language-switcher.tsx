import type { ComponentPropsWithoutRef } from "react";
import { cn } from "../lib/utils.js";
import { NativeSelect, NativeSelectOption } from "./ui/native-select.js";
import { Button } from "./ui/button.js";
import { Languages } from "lucide-react";

export interface LanguageOption {
  value: string;
  label: string;
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
  disabled?: boolean;
}

export interface LanguageSwitcherProps extends Omit<
  ComponentPropsWithoutRef<"select">,
  "children" | "value" | "defaultValue" | "onChange" | "multiple" | "size" | "aria-label"
> {
  /** Localized accessible name for the native select. */
  label: string;
  value: string;
  options: readonly LanguageOption[];
  /** The host owns navigation, locale state and persistence. */
  onValueChange?: (value: string) => void;
  /** Optional localized submit text, shown only with JavaScript disabled.
   * Place the control in a host-owned form, or provide its form id. */
  fallbackLabel?: string;
}

/** A native, server-renderable language control; no locale catalog or storage. */
export function LanguageSwitcher({
  label,
  value,
  options,
  onValueChange,
  fallbackLabel,
  className,
  disabled,
  ...props
}: LanguageSwitcherProps) {
  const unavailable = disabled || options.length === 0;
  return (
    <div className="a360-language-switcher" data-slot="language-switcher" dir={props.dir}>
      <Languages size={16} aria-hidden="true" data-slot="language-switcher-icon" />
      <NativeSelect
        {...props}
        className={cn("a360-control", className)}
        aria-label={label}
        data-language-select=""
        value={value}
        disabled={unavailable}
        onChange={(event) => onValueChange?.(event.currentTarget.value)}
      >
        {options.map((option) => (
          <NativeSelectOption key={option.value} value={option.value}
            lang={option.lang} dir={option.dir} disabled={option.disabled}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {fallbackLabel && (
        <noscript>
          <Button type="submit" variant="outline" form={props.form} disabled={unavailable}>
            {fallbackLabel}
          </Button>
        </noscript>
      )}
    </div>
  );
}
