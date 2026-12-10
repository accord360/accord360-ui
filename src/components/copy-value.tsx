"use client";
import { useI18n } from "../i18n.js";
import { useState, useEffect, useRef } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "./ui/button.js";

/** Copies only explicitly supplied public metadata or intentionally displayed one-time values. */
export function CopyValue({
  value,
  label,
  multiline = false,
  native = false,
}: {
  value: string;
  label?: string;
  multiline?: boolean;
  /** Selectable server-only presentation for sensitive pages without hydration. */
  native?: boolean;
}) {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const request = useRef(0);
  useEffect(() => { setStatus("idle"); return () => { request.current++; }; }, [value]);
  const copy = async () => {
    const current = ++request.current;
    try {
      await navigator.clipboard.writeText(value);
      if (request.current === current) setStatus("copied");
    } catch {
      if (request.current === current) setStatus("failed");
    }
  };
  if (native && multiline)
    return (
      <textarea
        aria-label={label ?? t("copy.native")}
        readOnly
        value={value}
        rows={Math.min(12, value.split("\n").length)}
        className="a360-control"
      />
    );
  if (native)
    return (
      <input
        aria-label={label ?? t("copy.native")}
        readOnly
        value={value}
        className="a360-control"
      />
    );
  if (!label)
    return (
      <span className="a360-copy"><button type="button" className="a360-copy-button copy-value" aria-label={t("copy.value")} onClick={copy}>
        {status === "copied" ? <Check size={14} /> : <Copy size={14} />}
        <span role="status">
          {status === "copied" ? t("copy.copied") : status === "failed" ? t("copy.fallback") : t("copy.action")}
        </span>
      </button>{status === "failed" && <input aria-label={t("copy.native")} className="a360-control" readOnly value={value} />}</span>
    );
  return (
    <span className={`a360-copy inline-flex max-w-full gap-2 ${multiline ? "items-start" : "items-center"}`}>
      <code className={`min-w-0 break-all text-sm ${multiline ? "whitespace-pre-wrap" : ""}`}>
        {value}
      </code>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={t("copy.label", {label})}
        onClick={copy}
      >
        {status === "copied" ? <Check /> : <Copy />}
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        {status === "copied" ? t("copy.copied") : status === "failed" ? t("copy.failed") : ""}
      </span>
    </span>
  );
}
