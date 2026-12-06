"use client";

import {
  createFormHook,
  createFormHookContexts,
  useStore,
} from "@tanstack/react-form";
import {
  Button,
  FormField,
  TextField,
  type ButtonProps,
  type FormFieldProps,
  type TextFieldProps,
} from "../index.js";

const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

type FormTextFieldProps = Omit<
  TextFieldProps,
  "name" | "value" | "defaultValue" | "onChange" | "onBlur" | "type"
> &
  Pick<FormFieldProps, "label" | "hint"> & {
    type?: "text" | "email" | "password" | "search" | "tel" | "url";
  };

function errorMessage(error: unknown): string | undefined {
  if (typeof error === "string") return error;
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return undefined;
}

export function FormTextField({
  id,
  label,
  hint,
  ...props
}: FormTextFieldProps) {
  const field = useFieldContext<string>();
  const value = useStore(field.store, (state) => state.value);
  const meta = useStore(field.store, (state) => state.meta);
  const submissionAttempts = useStore(
    field.form.store,
    (state) => state.submissionAttempts,
  );
  const messages =
    meta.isTouched || submissionAttempts > 0
      ? meta.errors.map(errorMessage).filter((message) => message !== undefined)
      : [];
  const errors = [...new Set(messages.filter(Boolean))];

  return (
    <FormField id={id} label={label} hint={hint} error={errors.join(" ")}>
      <TextField
        {...props}
        name={field.name}
        onBlur={field.handleBlur}
        onChange={(event) => field.handleChange(event.currentTarget.value)}
        value={value ?? ""}
      />
    </FormField>
  );
}

interface SubmitButtonProps extends Omit<ButtonProps, "type"> {
  pendingLabel?: string;
}

export function SubmitButton({
  children,
  disabled,
  loading,
  pendingLabel,
  ...props
}: SubmitButtonProps) {
  const form = useFormContext();
  const canSubmit = useStore(form.store, (state) => state.canSubmit);
  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

  return (
    <Button
      {...props}
      type="submit"
      disabled={disabled || !canSubmit}
      loading={loading || isSubmitting}
    >
      {isSubmitting ? (pendingLabel ?? children) : children}
    </Button>
  );
}

export const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: { TextField: FormTextField },
  formComponents: { SubmitButton },
});
