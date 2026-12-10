"use client";
import { useI18n } from "../i18n.js";
import { createContext, forwardRef, useContext, useId, useState } from "react";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";
import { cn as classes } from "../lib/utils.js";
import { Badge as RegistryBadge } from "./ui/badge.js";
export type StatusTone = "neutral" | "success" | "warning" | "danger" | "info";
export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone;
  /** Auth360 status value; explicit children and tone remain authoritative. */
  value?: string;
}
/** Text communicates status; tone is supplemental. Add role="status" only for live updates. */
export function StatusBadge({
  tone,
  value,
  children,
  className,
  ...props
}: StatusBadgeProps) {
  const { t } = useI18n();
  return (
    <RegistryBadge
      {...props}
      className={classes("a360-badge", `a360-badge--${tone ?? (value && ["active", "enabled", "open", "verified"].includes(value) ? "success" : value && ["suspended", "disabled", "retired", "revoked"].includes(value) ? "danger" : "neutral")}`, className)}
    >{children ?? (value === "invite_only" ? t("status.inviteOnly") : value?.replace(/_/g, " "))}</RegistryBadge>
  );
}
