# Internationalization and browser-local time

English remains the default. Existing callers need no provider and keep their
existing props. `I18nProvider` scopes locale, direction and partial message
overrides; it neither mutates `<html>` nor owns application translations,
storage, cookies, navigation or authentication.

```tsx
import { I18nProvider, ThemeRoot, ModeSwitcher, DateTime } from '@accord360/ui';

<I18nProvider
  locale="fr-FR"
  messages={{
    'appearance.label': 'Présentation',
    'appearance.title': 'Mode de couleur',
    'mode.dark': 'Sombre',
    'close': 'Fermer',
  }}
>
  <ThemeRoot>
    <ModeSwitcher />
    <DateTime value="2026-12-09T23:30:00Z" />
  </ThemeRoot>
</I18nProvider>
```

`englishMessages`, `MessageKey` and `MessageOverrides` expose the complete
component-owned catalog. Overrides are plain text, not HTML. Named placeholders
such as `{label}`, `{name}`, `{page}` and `{pages}` can be reordered. Missing keys
fall back individually to English. Supply the same locale/messages on server
and client. Provider instances are isolated; nested providers define independent
scopes. Explicit component props, children, custom palette labels, captions,
field labels, validation errors and domain/status values remain caller-owned.
The built-in `invite_only` label has a message key; arbitrary status values are
not translated by guessing their meaning.

`useI18n()` supplies `t`, `locale`, `direction` and locale-sensitive
`formatNumber`. `createI18n` from `@accord360/ui/messages` is the pure equivalent
for request-local server rendering and native documents. There is no global
translation singleton or browser-language detection. The application chooses
its language; the browser supplies the time zone independently.

## Covered component copy

Mode/palette names, hints and close labels; console skip/menu/navigation labels;
copy buttons, native labels, feedback and fallback; selection placeholders,
validation and save feedback; conflict recovery copy; account defaults and
sign-out labels; provider submit copy; empty tables and formatted page counts;
pagination/breadcrumb labels; dialog/sheet dismissal; sidebar controls/mobile
presentation; notification container labels; and pending/invalid time labels
all have shared override points.

Public `DialogContent`, `DialogFooter`, `SheetContent`, `Pagination`, previous/
next page links, `Breadcrumb`, sidebar trigger and rail use thin localized
adapters over canonical registry primitives. `Registry*` exports preserve the
raw upstream versions. Raw primitives under `src/components/ui` remain official
CLI sources. Decorative upstream ellipsis strings are hidden from sight and
assistive technology. Use the public adapters for localized user-facing copy.

Native `SecretInput` deliberately has no context hook or hydration requirement.
Project complete localized visibility labels into it explicitly:

```tsx
import { createI18n } from '@accord360/ui/messages';
import { SecretInput, secretVisibilityScript } from '@accord360/ui/secret-input';
const { t } = createI18n({
  locale: 'fr-FR',
  messages: { 'secret.show': 'Afficher {label}', 'secret.hide': 'Masquer {label}' },
});
<SecretInput id="password" label="mot de passe"
  showLabel={t('secret.show', { label: 'mot de passe' })}
  hideLabel={t('secret.hide', { label: 'mot de passe' })} />;
```

The fixed enhancement reads only the supplied visibility labels and changes the
input type and pressed state. It never reads a credential value or constructs
English grammar. Native hosts must compute their CSP hash from the exact
exported `secretVisibilityScript`, which changed in this release.

## Direction

Direction is derived from the selected locale using Intl locale information,
with a language fallback, or explicitly selected using `direction="rtl"` or
`"ltr"`. Radix receives a scoped direction provider. `ThemeRoot` and
`useThemeAttributes()` project `lang` and `dir` into the DOM and portals without
changing the document. Locale-aware components follow logical alignment;
previous/next and breadcrumb arrows mirror, and horizontal appearance keyboard
navigation follows RTL direction. Supply `dir`/`lang` on an application document
when the whole page should follow the same convention. An app-owned layout
outside ThemeRoot remains the host's responsibility.

## Real instants use the browser's IANA zone

Use `DateTime` for timestamps. It reads
`Intl.DateTimeFormat().resolvedOptions().timeZone` in the browser after hydration,
validates the IANA zone, and formats the original instant with that zone's rules.
It uses no geolocation and does not use the server's default zone. Zone settings
are refreshed on page restoration and document visibility changes.

The first server render and first client render both contain the same `—`
placeholder and semantic `<time datetime="…">`. Once the browser resolves its
zone, the display updates. This prevents hydration mismatches and incorrect
server-local flashes without suppressing hydration warnings. If the browser
cannot provide a valid zone, the placeholder remains with a localizable
accessible explanation. `placeholder` is app-overridable; there is no silent
UTC/server fallback. Invalid inputs also retain the placeholder and an invalid
date label.

`DateTime` takes a Date, epoch milliseconds, or an ISO instant string with `Z` or
an explicit offset. `options` accepts Intl formatting options except timeZone;
callers cannot substitute the server's zone. Defaults include a short zone name
so repeated daylight-saving hours remain distinguishable. Date-only and
unqualified local wall-time strings are not treated as instants.

For a lower-level formatter, `formatInstant` from `@accord360/ui/date-format`
requires an explicit IANA zone and has no zone default. For user-facing instant
displays, use DateTime or pass a zone already resolved from the browser. Locale
and time zone are separate: French text may correctly display in a Tokyo zone.
The original Date, API strings and stored timestamps are never mutated.

Use `CalendarDate` or `formatCalendarDate` for valid `YYYY-MM-DD` calendar dates.
They format the same calendar day in every browser zone. The internal UTC
formatter only anchors that date; it does not interpret it as a user instant.
Durations are quantities and remain app-owned; do not pass them to DateTime.

## Review and verification

Storybook's **Review → Internationalization** has pseudolocalized and RTL
examples using German number/date formatting. These are test fixtures, not a
production translation catalog. **Accord360 → DateTime** demonstrates browser
zone display, date rollover, spring/fall daylight-saving boundaries, and invalid
inputs. CalendarDate has independent English/German examples.

`pnpm test` covers English fallback, scoped overrides, interpolation, accessible
labels, RTL keyboard direction, native labels, number/date formatting, distinct
zones, rollover, DST gaps/repeated hours, calendar dates, SSR/hydration agreement,
and unavailable-zone recovery. `pnpm check:storybook:browser` exercises actual
Chromium contexts for Los Angeles, Kolkata and Berlin, plus the pseudolocalized
RTL view and unavailable-zone behavior.
