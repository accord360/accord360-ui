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
import { Button as RegistryButton } from "./ui/button.js";
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      className,
      type = "button",
      children,
      ...props
    },
    ref,
  ) {
    return (
      <RegistryButton
        {...props}
        variant={
          variant === "primary"
            ? "default"
            : variant === "danger"
              ? "destructive"
              : variant
        }
        size={size === "md" ? "default" : size}
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={classes(
          "a360-button",
          `a360-button--${variant}`,
          `a360-button--${size}`,
          className,
        )}
      >
        {loading && <span aria-hidden="true" className="a360-spinner" />}
        {children}
      </RegistryButton>
    );
  },
);
