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
export interface ConsoleShellProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  brand: ReactNode;
  navigation: ReactNode;
  navigationLabel?: string;
  header?: ReactNode;
  headerActions?: ReactNode;
  sidebarFooter?: ReactNode;
  mainLabel?: string;
}
export function ConsoleShell({
  brand,
  navigation,
  navigationLabel = "Main navigation",
  header,
  headerActions,
  sidebarFooter,
  mainLabel = "Main content",
  children,
  className,
  ...props
}: ConsoleShellProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div {...props} className={classes("a360-console", className)}>
      <a className="a360-skip" href={`#${id}-main`}>
        Skip to content
      </a>
      <header className="a360-topbar">
        <div className="a360-brand">{brand}</div>
        <RegistryButton
          type="button"
          className="a360-button a360-button--secondary a360-menu-toggle"
          aria-expanded={open}
          aria-controls={`${id}-sidebar`}
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          Menu
        </RegistryButton>
        <div className="a360-topbar-title">{header}</div>
        <div className="a360-actions">{headerActions}</div>
      </header>
      <aside id={`${id}-sidebar`} className="a360-sidebar" data-open={open}>
        <nav
          aria-label={navigationLabel}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {navigation}
        </nav>
        {sidebarFooter && (
          <div className="a360-sidebar-footer">{sidebarFooter}</div>
        )}
      </aside>
      <main
        id={`${id}-main`}
        tabIndex={-1}
        aria-label={mainLabel}
        className="a360-main"
      >
        {children}
      </main>
    </div>
  );
}
