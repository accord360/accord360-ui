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
import { Field, FieldLabel, FieldDescription, FieldError } from "./ui/field.js";
import { NativeSelect } from "./ui/native-select.js";
import { Input as RegistryInput } from "./ui/input.js";
type FieldContextValue = { id: string; describedBy?: string; invalid: boolean };
const FieldContext = createContext<FieldContextValue | undefined>(undefined);
export interface FormFieldProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /** Must match a nested control id when supplying a custom id. One control per field. */
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}
export function FormField({
  id: suppliedId,
  label,
  hint,
  error,
  children,
  className,
  ...props
}: FormFieldProps) {
  const generatedId = useId();
  const id = suppliedId ?? `a360-${generatedId}`;
  const invalid =
    error !== undefined && error !== null && error !== false && error !== "";
  const describedBy =
    [hint ? `${id}-hint` : "", invalid ? `${id}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <FieldContext.Provider value={{ id, describedBy, invalid }}>
      <Field {...props} className={classes("a360-field", className)}>
        <FieldLabel className="a360-label" htmlFor={id}>
          {label}
        </FieldLabel>
        {children}
        {hint && (
          <FieldDescription id={`${id}-hint`} className="a360-hint">
            {hint}
          </FieldDescription>
        )}
        {invalid && (
          <FieldError id={`${id}-error`} className="a360-error" role="alert">
            {error}
          </FieldError>
        )}
      </Field>
    </FieldContext.Provider>
  );
}
function useControl(props: {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: InputHTMLAttributes<HTMLInputElement>["aria-invalid"];
}) {
  const field = useContext(FieldContext);
  return {
    id: field?.id ?? props.id,
    "aria-describedby":
      [field?.describedBy, props["aria-describedby"]]
        .filter(Boolean)
        .join(" ") || undefined,
    "aria-invalid": field?.invalid || props["aria-invalid"] || undefined,
  };
}
export type TextFieldProps = InputHTMLAttributes<HTMLInputElement>;
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField({ className, ...props }, ref) {
    const accessibility = useControl(props);
    return (
      <RegistryInput
        {...props}
        {...accessibility}
        ref={ref}
        className={classes("a360-control", className)}
      />
    );
  },
);
export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ className, size, ...props }, ref) {
    const accessibility = useControl(props);
    return (
      <NativeSelect
        {...props}
        {...accessibility}
        ref={(node) => {
          if (node) node.size = size ?? 0;
          if (typeof ref === "function") return ref(node);
          else if (ref) ref.current = node;
        }}
        className={classes("a360-control", className)}
      />
    );
  },
);
