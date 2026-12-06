"use client";

import { forwardRef } from "react";
import type {
  ComponentPropsWithoutRef,
  ForwardRefExoticComponent,
  RefAttributes,
} from "react";
import { Tabs as TabsTypes } from "radix-ui";
import {
  Tabs as Root,
  TabsList as List,
  TabsTrigger as Trigger,
  TabsContent as Content,
} from "./ui/tabs.js";
const TabsPrimitive = { Root, List, Trigger, Content };

export type TabsProps = ComponentPropsWithoutRef<typeof TabsTypes.Root>;
export type TabsListProps = ComponentPropsWithoutRef<typeof TabsTypes.List>;
export type TabsTriggerProps = ComponentPropsWithoutRef<
  typeof TabsTypes.Trigger
>;
export type TabsContentProps = ComponentPropsWithoutRef<
  typeof TabsTypes.Content
>;
const classes = (base: string, extra?: string) =>
  [base, extra].filter(Boolean).join(" ");

export const Tabs: ForwardRefExoticComponent<
  TabsProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { className, ...props },
  ref,
) {
  return (
    <TabsPrimitive.Root
      {...props}
      ref={ref}
      className={classes("a360-tabs", className)}
    />
  );
});
export const TabsList: ForwardRefExoticComponent<
  TabsListProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { className, ...props },
  ref,
) {
  return (
    <TabsPrimitive.List
      {...props}
      ref={ref}
      className={classes("a360-tabs-list", className)}
    />
  );
});
export const TabsTrigger: ForwardRefExoticComponent<
  TabsTriggerProps & RefAttributes<HTMLButtonElement>
> = forwardRef<HTMLButtonElement, TabsTriggerProps>(function TabsTrigger(
  { className, ...props },
  ref,
) {
  return (
    <TabsPrimitive.Trigger
      {...props}
      ref={ref}
      className={classes("a360-tabs-trigger", className)}
    />
  );
});
export const TabsContent: ForwardRefExoticComponent<
  TabsContentProps & RefAttributes<HTMLDivElement>
> = forwardRef<HTMLDivElement, TabsContentProps>(function TabsContent(
  { className, ...props },
  ref,
) {
  return (
    <TabsPrimitive.Content
      {...props}
      ref={ref}
      className={classes("a360-tabs-content", className)}
    />
  );
});
