"use client";
import { useI18n } from "../i18n.js";
import { useId, type ComponentProps } from "react";
import { FormField, TextField } from "./form-field.js";
import { Field, FieldLabel, FieldError, FieldDescription } from "./ui/field.js";
import { Checkbox } from "./ui/checkbox.js";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./ui/select.js";
import { useThemeAttributes } from "../lib/use-theme-attributes.js";
type Errors = Array<{ message?: string } | undefined>;
type Common = { label: string; errors?: Errors; description?: string };
const messages = (errors: Errors) => errors.filter((error) => Boolean(error?.message));
/** Auth360's labeled field API, composed from the existing canonical TextField. */
export function LabeledTextField({ label, errors = [], description, ...props }: Common & ComponentProps<typeof TextField>) {
  const generated = useId();
  const validErrors = messages(errors);
  return <FormField id={props.id ?? generated} label={label} hint={description} error={validErrors.length ? validErrors.map((error) => error!.message).join(" ") : undefined}>
    <TextField {...props} />
  </FormField>;
}
export function ChoiceField({ label, value, onChange, options, errors = [], description, disabled }: Common & {
  value: string; onChange: (value: string) => void; options: ReadonlyArray<readonly [string, string]>; disabled?: boolean;
}) {
  const id = useId();
  const {t} = useI18n();
  const appearance = useThemeAttributes();
  const validErrors = messages(errors);
  const describedBy = [description && `${id}-description`, validErrors.length > 0 && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return <Field data-invalid={validErrors.length > 0}>
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger id={id} aria-invalid={validErrors.length > 0} aria-describedby={describedBy}>
        <SelectValue placeholder={t("choice.placeholder")}>{options.find(([option]) => option === value)?.[1] ?? t("choice.placeholder")}</SelectValue>
      </SelectTrigger>
      <SelectContent {...appearance}>{options.map(([value, title]) => <SelectItem key={value} value={value}>{title}</SelectItem>)}</SelectContent>
    </Select>
    {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
    <FieldError id={`${id}-error`} errors={validErrors} />
  </Field>;
}
export function BooleanField({ label, value, onChange, disabled, errors = [], description }: Common & {
  value: boolean; onChange: (value: boolean) => void; disabled?: boolean;
}) {
  const id = useId();
  const validErrors = messages(errors);
  return <Field orientation="horizontal" data-invalid={validErrors.length > 0}>
    <Checkbox id={id} disabled={disabled} checked={value} aria-invalid={validErrors.length > 0}
      aria-describedby={[description && `${id}-description`, validErrors.length > 0 && `${id}-error`].filter(Boolean).join(" ") || undefined}
      onCheckedChange={(checked) => onChange(checked === true)} />
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
    <FieldError id={`${id}-error`} errors={validErrors} />
  </Field>;
}
