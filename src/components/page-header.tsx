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

import { CardHeader, CardTitle, CardDescription } from "./ui/card.js";
export interface PageHeaderProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
}
export function PageHeader({
  title,
  description,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <CardHeader {...props} className={classes("a360-page-header", className)}>
      <div>
        <CardTitle>
          <h1 className="a360-page-title">{title}</h1>
        </CardTitle>
        {description && (
          <CardDescription className="a360-page-description">
            {description}
          </CardDescription>
        )}
      </div>
      {actions && <div className="a360-actions">{actions}</div>}
    </CardHeader>
  );
}
