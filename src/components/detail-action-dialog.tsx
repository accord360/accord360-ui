"use client";
import { useThemeAttributes } from "../lib/use-theme-attributes.js";
import { useState, type ReactNode } from "react";
import { Button } from "./accord-button.js";
import {Dialog, DialogTrigger, DialogHeader, DialogTitle, DialogDescription} from "./ui/dialog.js";
import {DialogContent} from "./localized-overlays.js";
export function DetailActionDialog({
  action,
  title,
  description,
  children,
}: {
  action: string;
  title: string;
  description: string;
  children: (close: () => void) => ReactNode;
}) {
  const appearance = useThemeAttributes();
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">{action}</Button>
      </DialogTrigger>
      <DialogContent {...appearance}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children(() => setOpen(false))}
      </DialogContent>
    </Dialog>
  );
}
