"use client";
import { useI18n } from "../i18n.js";
import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { ChoiceField } from "./form-fields.js";
import { Button } from "./ui/button.js";

export function SelectionForm({
  label,
  options,
  submitLabel,
  onSubmit,
}: {
  label: string;
  options: Array<readonly [string, string]>;
  submitLabel: string;
  onSubmit: (value: string) => Promise<{ error: string | null }>;
}) {
  const { t } = useI18n();
  const [outcome, setOutcome] = useState<"saved" | "failed" | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const form = useForm({
    defaultValues: { selected: "" },
    validators: { onSubmit: ({ value }) => value.selected && options.some(([option]) => option === value.selected) ? undefined : { fields: { selected: { message: "choice.required" } } }, onChange: ({ value }) => value.selected ? undefined : { fields: { selected: { message: "choice.required" } } } },
    onSubmit: async ({ value }) => {
      setMessage(null);
      setOutcome(null);
      try {
        const result = await onSubmit(value.selected);
        setMessage(result.error);
        if (!result.error) setOutcome("saved");
        if (!result.error) form.reset();
      } catch {
        setOutcome("failed");
      }
    },
  });
  return (
    <form
      className="a360-stack"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => <form.Field name="selected">
        {(field) => (
          <ChoiceField
            label={label}
            disabled={submitting || options.length === 0}
            value={field.state.value}
            onChange={field.handleChange}
            options={options}
            errors={field.state.meta.errors.map(error => error ? {message:t("choice.required")} : undefined)}
          />
        )}
      </form.Field>}
      </form.Subscribe>
      {(message || outcome) && <p role="status">{message ?? t(outcome === "saved" ? "selection.saved" : "selection.failed")}</p>}
      <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
        {([canSubmit, submitting]) => (
          <Button
            variant="outline"
            disabled={!canSubmit || submitting || options.length === 0}
            type="submit"
          >
            {submitting ? t("selection.saving") : submitLabel}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}
