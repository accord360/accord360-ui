"use client";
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
}
/** Text communicates status; tone is supplemental. Add role="status" only for live updates. */
export function StatusBadge({
  tone = "neutral",
  className,
  ...props
}: StatusBadgeProps) {
  return (
    <RegistryBadge
      {...props}
      className={classes("a360-badge", `a360-badge--${tone}`, className)}
    />
  );
}
