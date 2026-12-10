"use client";
import { useI18n } from "../i18n.js";
import type { ComponentProps } from "react";
import { Sidebar as RegistrySidebar, useSidebar } from "./ui/sidebar.js";
import {Sheet, SheetHeader, SheetTitle, SheetDescription} from "./ui/sheet.js";
import {SheetContent} from "./localized-overlays.js";
import { useThemeAttributes } from "../lib/use-theme-attributes.js";
import { cn } from "../lib/utils.js";
/** Keeps scoped appearance on the mobile registry sheet as well as the desktop sidebar. */
export function Sidebar({ side, collapsible = "offcanvas", children, className, ...props }: ComponentProps<typeof RegistrySidebar>) {
  const {t,direction} = useI18n();
  const placement=side ?? (direction === "rtl" ? "right" : "left");
  const { isMobile, openMobile, setOpenMobile } = useSidebar();
  const appearance = useThemeAttributes();
  if (!isMobile || collapsible === "none") return <RegistrySidebar {...props} side={placement} collapsible={collapsible} className={className}>{children}</RegistrySidebar>;
  return <Sheet open={openMobile} onOpenChange={setOpenMobile}>
    <SheetContent {...props} {...appearance} className={cn(appearance.className, "a360-mobile-sidebar", className)} side={placement} dir={direction} data-side={placement}>
      <SheetHeader><SheetTitle>{t("sidebar.title")}</SheetTitle><SheetDescription>{t("sidebar.description")}</SheetDescription></SheetHeader>
      {children}
    </SheetContent>
  </Sheet>;
}
