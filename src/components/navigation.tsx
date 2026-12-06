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
export interface NavItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  active?: boolean;
  icon?: ReactNode;
}
export const NavItem = forwardRef<HTMLAnchorElement, NavItemProps>(
  function NavItem({ active, icon, className, children, ...props }, ref) {
    return (
      <RegistryButton asChild variant="ghost">
        <a
          {...props}
          ref={ref}
          aria-current={active ? "page" : props["aria-current"]}
          className={classes("a360-nav-item", className)}
        >
          {icon && (
            <span aria-hidden="true" className="a360-nav-icon">
              {icon}
            </span>
          )}
          <span>{children}</span>
        </a>
      </RegistryButton>
    );
  },
);
export interface NavGroupProps extends HTMLAttributes<HTMLElement> {
  label: string;
}
export function NavGroup({
  label,
  children,
  className,
  ...props
}: NavGroupProps) {
  const id = useId();
  return (
    <section
      {...props}
      aria-labelledby={id}
      className={classes("a360-nav-group", className)}
    >
      <h2 id={id} className="a360-nav-label">
        {label}
      </h2>
      {children}
    </section>
  );
}
