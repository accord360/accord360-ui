"use client";
import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { Direction } from 'radix-ui';
export { englishMessages } from './lib/messages.js';
export type { MessageKey, MessageOverrides, UIMessages } from './lib/messages.js';
import { createI18n, type I18nOptions } from "./lib/messages.js";
export { createI18n } from "./lib/messages.js";
export type { I18nOptions, TextDirection } from "./lib/messages.js";
export type I18nValue = ReturnType<typeof createI18n>;
const defaultI18n = createI18n();
const I18nContext = createContext<I18nValue>(defaultI18n);
/** No storage or document mutation. ThemeRoot and portal adapters apply lang/dir locally. */
export function I18nProvider({ children, ...options }: I18nOptions & { children: ReactNode }) {
  const value = useMemo(() => createI18n(options), [options.locale, options.direction, options.messages]);
  return <I18nContext.Provider value={value}><Direction.Provider dir={value.direction}>{children}</Direction.Provider></I18nContext.Provider>;
}
export function useI18n() { return useContext(I18nContext); }
