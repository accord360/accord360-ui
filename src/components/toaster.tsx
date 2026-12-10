"use client";
import {useI18n} from "../i18n.js";
import type { ComponentProps } from "react";
import { Toaster as RegistryToaster } from "./ui/sonner.js";
import { useThemeAttributes } from "../lib/use-theme-attributes.js";
import { cn } from "../lib/utils.js";
/** Scoped appearance overrides next-themes defaults in the canonical registry toaster. */
export function Toaster({ className, style, ...props }: ComponentProps<typeof RegistryToaster>) {
  const {t}=useI18n();
  const appearance = useThemeAttributes();
  return <RegistryToaster containerAriaLabel={t("toast.label")} {...props} {...appearance}
    theme={appearance["data-accord-theme"]}
    className={cn(appearance.className, "a360-toaster", className)}
    style={{ ...appearance.style, "--normal-bg": "var(--a360-surface)", "--normal-text": "var(--a360-text)", "--normal-border": "var(--a360-border)", "--border-radius": "var(--a360-radius)", ...style } as React.CSSProperties} />;
}
