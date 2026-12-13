/** English defaults are also the type-safe, app-overridable message catalog. */
export const englishMessages = {
  'appearance.label': 'Appearance', 'appearance.title': 'Color mode',
  'appearance.darkMode': 'Dark mode', 'appearance.accent': 'Accent',
  'appearance.hint': 'System follows your device appearance.',
  'mode.system': 'System', 'mode.light': 'Light', 'mode.dark': 'Dark',
  'palette.label': 'Color palette', 'palette.hint': 'Primary and secondary accents. Light/dark mode stays unchanged.',
  'palette.emerald': 'Emerald', 'palette.indigo': 'Indigo and cyan', 'palette.amber': 'Amber', 'palette.slate': 'Slate',
  'close': 'Close', 'appearance.close': 'Close appearance',
  'navigation.label': 'Main navigation', 'navigation.main': 'Main content', 'navigation.skip': 'Skip to content',
  'navigation.open': 'Open navigation', 'navigation.close': 'Close navigation', 'navigation.menu': 'Menu',
  'sidebar.title': 'Navigation', 'sidebar.description': 'Choose a page in your workspace.', 'sidebar.toggle': 'Toggle Sidebar',
  'breadcrumb.label': 'breadcrumb',
  'account.subtitle': 'Account & security', 'account.signOut': 'Sign out',
  'copy.value': 'Copy value', 'copy.label': 'Copy {label}', 'copy.native': 'Value to copy',
  'copy.action': 'Copy', 'copy.copied': 'Copied', 'copy.fallback': 'Select to copy', 'copy.failed': 'Unable to copy',
  'secret.show': 'Show {label}', 'secret.hide': 'Hide {label}',
  'choice.placeholder': 'Select an option', 'choice.required': 'Select an option.',
  'selection.saved': 'Saved.', 'selection.failed': 'Unable to save. Try again.', 'selection.saving': 'Saving…',
  'failure.preserved': 'Your entries are preserved. Reload the current values before trying again.',
  'failure.reload': 'Reload Current Values', 'failure.title': 'Reload current values?',
  'failure.description': 'This discards your unsaved entries and loads the latest saved version.',
  'failure.cancel': 'Keep Editing', 'failure.confirm': 'Discard and Reload',
  'status.inviteOnly': 'Invitation only', 'provider.continue': 'Continue with {name}',
  'table.empty': 'No results found.', 'table.pagination': 'Table pagination',
  'pagination.label': 'pagination', 'pagination.page': 'Page {page}', 'pagination.status': 'Page {page} of {pages}',
  'pagination.empty': 'No pages', 'pagination.previous': 'Previous', 'pagination.next': 'Next',
  'pagination.previousLabel': 'Go to previous page', 'pagination.nextLabel': 'Go to next page',
  'toast.label': 'Notifications', 'time.pending': 'Local time unavailable', 'time.invalid': 'Invalid date',
} as const;
export type MessageKey = keyof typeof englishMessages;
export type UIMessages = { [K in MessageKey]: string };
export type MessageOverrides = Partial<UIMessages>;
export function interpolate(message: string, values: Record<string, string | number> = {}) {
  return message.replace(/\{(\w+)\}/g, (token, key: string) => values[key] === undefined ? token : String(values[key]));
}

export type TextDirection = 'ltr' | 'rtl';
export interface I18nOptions { locale?: string; direction?: TextDirection; messages?: MessageOverrides }
/** Pure, request-local resolver, also usable when building non-hydrated documents. */
export function createI18n({ locale = 'en', direction, messages = {} }: I18nOptions = {}) {
  const canonical = Intl.getCanonicalLocales(locale)[0] ?? 'en';
  const info = new Intl.Locale(canonical) as Intl.Locale & { getTextInfo?: () => {direction: TextDirection}; textInfo?: {direction: TextDirection} };
  const dir = direction ?? info.getTextInfo?.().direction ?? info.textInfo?.direction ?? (/^(ar|fa|he|ur|ps|sd|dv|yi)(-|$)/i.test(canonical) ? 'rtl' : 'ltr');
  return {
    locale: canonical, direction: dir,
    t: (key: MessageKey, values?: Record<string, string | number>) => interpolate(messages[key] ?? englishMessages[key], values),
    formatNumber: (value: number | bigint, options?: Intl.NumberFormatOptions) => new Intl.NumberFormat(canonical, options).format(value),
  };
}
