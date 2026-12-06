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
import {
  Card as RegistryCard,
  CardHeader as RegistryCardHeader,
  CardContent as RegistryCardContent,
} from "./ui/card.js";
export type CardProps = HTMLAttributes<HTMLDivElement>;
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, ...props },
  ref,
) {
  return (
    <RegistryCard
      {...props}
      ref={ref}
      className={classes("a360-card", className)}
    />
  );
});
export const Panel = Card;
export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <RegistryCardHeader
      {...props}
      className={classes("a360-card-header", className)}
    />
  );
}
export function CardBody({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <RegistryCardContent
      {...props}
      className={classes("a360-card-body", className)}
    />
  );
}
