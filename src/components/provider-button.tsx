"use client";
import { useI18n } from "../i18n.js";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./ui/button.js";
/** Native submit control; the host supplies provider artwork and form endpoints. */
export function ProviderButton({ name, icon, children, ...props }: Omit<ComponentProps<typeof Button>, "type"> & { name: string; icon?: ReactNode }) {
  const { t } = useI18n();
  return <Button {...props} type="submit" className={["a360-provider", props.className].filter(Boolean).join(" ")}>
    {icon && <span aria-hidden="true">{icon}</span>}{children ?? t("provider.continue", {name})}
  </Button>;
}
