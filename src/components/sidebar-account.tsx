"use client";
import { useI18n } from "../i18n.js";
import type { ReactNode } from "react";
import { Avatar, AvatarFallback } from "./ui/avatar.js";
import { LogOut } from "lucide-react";
import { Button } from "./ui/button.js";
/** Shared presentation only; the host owns account resolution and native logout. */
export function SidebarAccount({
  name,
  accountHref,
  signOutHref,
  signOutControl,
  children,
  subtitle,
}: {
  name: string;
  accountHref: string;
  signOutHref: string;
  signOutControl?: ReactNode;
  children?: ReactNode;
  subtitle?: string;
}) {
  const { t } = useI18n();
  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0])
      .join("")
      .toUpperCase() || "?";
  return (
    <div className="a360-account sidebar-account">
      <div className="sidebar-account-row">
        <a className="sidebar-account-profile" href={accountHref} title={name}>
          <Avatar className="account-avatar" aria-hidden="true">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <span className="min-w-0 truncate">
            {name}
            <small>{subtitle ?? t("account.subtitle")}</small>
          </span>
        </a>
        {signOutControl ?? (
          <Button asChild variant="ghost" size="icon" className="sidebar-signout">
            <a href={signOutHref} aria-label={t("account.signOut")} title={t("account.signOut")}>
              <LogOut size={17} aria-hidden="true" />
            </a>
          </Button>
        )}
      </div>
      {children}
    </div>
  );
}
