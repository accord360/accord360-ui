"use client";

// Adapted from the official shadcn/ui new-york-v4 registry (MIT).
// Utility class styling is mapped to Accord360's portable, scoped CSS.
// See reference/shadcn for the exact upstream source and license.
import { forwardRef } from 'react';
import type { ComponentProps, HTMLAttributes, InputHTMLAttributes } from 'react';
import { Slot, Label as LabelPrimitive } from 'radix-ui';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export const buttonVariants = cva('a360-button', {
  variants: {
    variant: { primary: 'a360-button--primary', secondary: 'a360-button--secondary', ghost: 'a360-button--ghost', danger: 'a360-button--danger' },
    size: { sm: 'a360-button--sm', md: 'a360-button--md' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});
export const ShadcnButton = forwardRef<HTMLButtonElement, ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }>(function ShadcnButton({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) {
  const Comp = asChild ? Slot.Root : 'button';
  return <Comp data-slot="button" data-variant={variant} data-size={size} className={cn(buttonVariants({ variant, size, className }))} {...props} ref={ref} />;
});
export const ShadcnInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function ShadcnInput({ className, type, ...props }, ref) {
  return <input type={type} data-slot="input" className={cn('a360-control', className)} {...props} ref={ref} />;
});
export const ShadcnLabel = forwardRef<HTMLLabelElement, ComponentProps<typeof LabelPrimitive.Root>>(function ShadcnLabel({ className, ...props }, ref) {
  return <LabelPrimitive.Root data-slot="label" className={cn('a360-label', className)} {...props} ref={ref} />;
});
export const ShadcnCard = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function ShadcnCard({ className, ...props }, ref) {
  return <div data-slot="card" className={cn('a360-card', className)} {...props} ref={ref} />;
});
export function ShadcnCardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-header" className={cn('a360-card-header', className)} {...props} />;
}
export function ShadcnCardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div data-slot="card-content" className={cn('a360-card-body', className)} {...props} />;
}
