"use client";
import type { ReactNode } from "react";
import { Button } from "./accord-button.js";
import {Dialog, DialogTrigger, DialogHeader, DialogTitle, DialogDescription} from "./ui/dialog.js";
import {DialogContent} from "./localized-overlays.js";
import { useThemeAttributes } from "../lib/use-theme-attributes.js";
/** The host owns submission, authorization, and the controlled open state. */
export function ActionDialog({ label, description, children, open, onOpenChange, destructive = false }: {
  label: string; description: string; children: ReactNode; open: boolean;
  onOpenChange: (open: boolean) => void; destructive?: boolean;
}) {
  const appearance = useThemeAttributes();
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogTrigger asChild><Button variant={destructive ? "danger" : "secondary"}>{label}</Button></DialogTrigger>
    <DialogContent {...appearance}>
      <DialogHeader><DialogTitle>{label}</DialogTitle><DialogDescription>{description}</DialogDescription></DialogHeader>
      {children}
    </DialogContent>
  </Dialog>;
}
