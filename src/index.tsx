"use client";

import { createContext, forwardRef, useContext, useId, useState } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';

import { ShadcnButton, ShadcnInput, ShadcnLabel, ShadcnCard, ShadcnCardHeader, ShadcnCardContent } from './primitives/shadcn.js';

const classes = (...values: (string | undefined | false)[]) => values.filter(Boolean).join(' ');
export type Theme = 'light' | 'dark' | 'system';
export interface ThemeRootProps extends HTMLAttributes<HTMLDivElement> { theme?: Theme }
/** Scope tokens and base typography without changing the host document. */
export const ThemeRoot = forwardRef<HTMLDivElement, ThemeRootProps>(function ThemeRoot({ theme = 'system', className, ...props }, ref) {
  return <div {...props} ref={ref} data-accord-theme={theme} className={classes('a360-root', className)} />;
});

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
  loading?: boolean;
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', size = 'md', loading = false, disabled, className, type = 'button', children, ...props }, ref) {
  return <ShadcnButton {...props} variant={variant} size={size} ref={ref} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={className}>{loading && <span aria-hidden="true" className="a360-spinner" />}{children}</ShadcnButton>;
});

type FieldContextValue = { id: string; describedBy?: string; invalid: boolean };
const FieldContext = createContext<FieldContextValue | undefined>(undefined);
export interface FormFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Must match a nested control id when supplying a custom id. One control per field. */
  id?: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}
export function FormField({ id: suppliedId, label, hint, error, children, className, ...props }: FormFieldProps) {
  const generatedId = useId();
  const id = suppliedId ?? `a360-${generatedId}`;
  const invalid = error !== undefined && error !== null && error !== false && error !== '';
  const describedBy = [hint ? `${id}-hint` : '', invalid ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;
  return <FieldContext.Provider value={{ id, describedBy, invalid }}><div {...props} className={classes('a360-field', className)}><ShadcnLabel htmlFor={id}>{label}</ShadcnLabel>{children}{hint && <div id={`${id}-hint`} className="a360-hint">{hint}</div>}{invalid && <div id={`${id}-error`} className="a360-error" role="alert">{error}</div>}</div></FieldContext.Provider>;
}
function useControl(props: { id?: string; 'aria-describedby'?: string; 'aria-invalid'?: InputHTMLAttributes<HTMLInputElement>['aria-invalid'] }) {
  const field = useContext(FieldContext);
  return {
    id: field?.id ?? props.id,
    'aria-describedby': [field?.describedBy, props['aria-describedby']].filter(Boolean).join(' ') || undefined,
    'aria-invalid': field?.invalid || props['aria-invalid'] || undefined,
  };
}
export type TextFieldProps = InputHTMLAttributes<HTMLInputElement>;
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ className, ...props }, ref) {
  const accessibility = useControl(props);
  return <ShadcnInput {...props} {...accessibility} ref={ref} className={className} />;
});
export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ className, ...props }, ref) {
  const accessibility = useControl(props);
  return <select {...props} {...accessibility} ref={ref} className={classes('a360-control', className)} />;
});

export type CardProps = HTMLAttributes<HTMLDivElement>;
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card({ className, ...props }, ref) {
  return <ShadcnCard {...props} ref={ref} className={className} />;
});
export const Panel = Card;
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <ShadcnCardHeader {...props} className={className} />;
}
export function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <ShadcnCardContent {...props} className={className} />;
}
export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export interface StatusBadgeProps extends HTMLAttributes<HTMLSpanElement> { tone?: StatusTone }
/** Text communicates status; tone is supplemental. Add role="status" only for live updates. */
export function StatusBadge({ tone = 'neutral', className, ...props }: StatusBadgeProps) {
  return <span {...props} className={classes('a360-badge', `a360-badge--${tone}`, className)} />;
}
export interface NavItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> { active?: boolean; icon?: ReactNode }
export const NavItem = forwardRef<HTMLAnchorElement, NavItemProps>(function NavItem({ active, icon, className, children, ...props }, ref) {
  return <a {...props} ref={ref} aria-current={active ? 'page' : props['aria-current']} className={classes('a360-nav-item', className)}>{icon && <span aria-hidden="true" className="a360-nav-icon">{icon}</span>}<span>{children}</span></a>;
});
export interface NavGroupProps extends HTMLAttributes<HTMLElement> { label: string }
export function NavGroup({ label, children, className, ...props }: NavGroupProps) {
  const id = useId();
  return <section {...props} aria-labelledby={id} className={classes('a360-nav-group', className)}><h2 id={id} className="a360-nav-label">{label}</h2>{children}</section>;
}
export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> { title: ReactNode; description?: ReactNode; actions?: ReactNode }
export function PageHeader({ title, description, actions, className, ...props }: PageHeaderProps) {
  return <div {...props} className={classes('a360-page-header', className)}><div><h1 className="a360-page-title">{title}</h1>{description && <p className="a360-page-description">{description}</p>}</div>{actions && <div className="a360-actions">{actions}</div>}</div>;
}
export interface ConsoleShellProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  brand: ReactNode;
  navigation: ReactNode;
  navigationLabel?: string;
  header?: ReactNode;
  headerActions?: ReactNode;
  sidebarFooter?: ReactNode;
  mainLabel?: string;
}
export function ConsoleShell({ brand, navigation, navigationLabel = 'Main navigation', header, headerActions, sidebarFooter, mainLabel = 'Main content', children, className, ...props }: ConsoleShellProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div {...props} className={classes('a360-console', className)}>
    <a className="a360-skip" href={`#${id}-main`}>Skip to content</a>
    <header className="a360-topbar"><div className="a360-brand">{brand}</div><button type="button" className="a360-button a360-button--secondary a360-menu-toggle" aria-expanded={open} aria-controls={`${id}-sidebar`} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>Menu</button><div className="a360-topbar-title">{header}</div><div className="a360-actions">{headerActions}</div></header>
    <aside id={`${id}-sidebar`} className="a360-sidebar" data-open={open}><nav aria-label={navigationLabel} onClick={(event) => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>{navigation}</nav>{sidebarFooter && <div className="a360-sidebar-footer">{sidebarFooter}</div>}</aside>
    <main id={`${id}-main`} tabIndex={-1} aria-label={mainLabel} className="a360-main">{children}</main>
  </div>;
}
