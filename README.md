# Accord360 UI

Shared React components and scoped themes for Accord360 applications. Licensed under [MIT](LICENSE); upstream shadcn MIT attribution is preserved in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Source map

| Location | Ownership |
| --- | --- |
| `src/components/ui/` | Canonical official shadcn CLI registry sources |
| `src/components/` | Thin Accord360 compatibility adapters, custom controls, console/navigation compositions and TanStack bindings |
| `src/stories/components/ui/` | One story file per registry component |
| `src/stories/components/` | One story file per custom component |
| `src/theme.tsx` | Theme context, types and hooks |
| `src/theme.css` | Scoped tokens, portable component styling and official CLI CSS target |
| `src/lib/` | Non-component utilities |
| `src/index.tsx` | Central public export surface |
| `tests/` | Vitest unit, component, accessibility and contract tests |

There is one canonical maintained implementation per registry primitive. The old aggregate, redundant upstream code snapshots, grouped component demos and top-level form/table/tabs source barrels were removed. `Panel` remains a compatibility alias of `Card` and shares its story.

## Official registry workflow

The official `shadcn` CLI is pinned in devDependencies and configured by `components.json`.

```sh
pnpm ui:add button --yes
pnpm typecheck
pnpm test
```

The updater fetches official registry files into `src/components/ui`, normalizes only utility and package-local NodeNext imports, and reuses `src/lib/utils.ts`. It does not create a second UI package. The CLI targets the existing `src/theme.css` with CSS-variable generation disabled; the unused empty `registry.css` was removed. Review any requested stylesheet changes while preserving the scoped Accord360 tokens.

Accord360 adapters map existing props and scoped styling onto registry structures. Consumers import the portable token stylesheet rather than needing a global Tailwind reset. ConsoleShell, page headings, navigation and the composed appearance control are application-neutral Accord360 compositions, not claimed registry components.

## Public API

```tsx
import {
  ThemeRoot, ModeSwitcher, Button, FormField, TextField,
  Tabs, TabsList, TabsTrigger, TabsContent,
} from '@accord360/ui';
import '@accord360/ui/theme.css';

<ThemeRoot defaultTheme="system" storageKey="application-theme">
  <ModeSwitcher label="Appearance" />
  <Tabs defaultValue="build">
    <TabsList aria-label="Template editor">
      <TabsTrigger value="build">Build</TabsTrigger>
      <TabsTrigger value="preview">Preview</TabsTrigger>
    </TabsList>
    <TabsContent value="build"><FormField label="Subject"><TextField /></FormField></TabsContent>
    <TabsContent value="preview">Application-owned preview</TabsContent>
  </Tabs>
</ThemeRoot>
```

ModeSwitcher uses an Auth360-inspired appearance popover with System, Light and Dark choices, keyboard selection and focus return. ThemeRoot follows the operating system in System mode; mode persistence is opt-in through storageKey. ThemeControl is a thin compatibility alias of ModeSwitcher. The legacy native mode selector has been removed.

All intended public controls are exported from the central index. Existing names keep their props; colliding raw registry components use Registry-prefixed names (for example RegistryButton, RegistryCard and RegistryTabs). Input, Label, Badge, Popover parts, RadioGroup parts, Card parts, DataTable, TablePagination and useAppForm are available centrally. Existing `@accord360/ui/form` and `/table` imports remain compatible through export-map entries pointing directly at the compiled canonical modules. Their runtime dependencies are declared by the package.

## Storybook and verification

```sh
pnpm typecheck
pnpm test
pnpm check:stories
pnpm build:storybook
pnpm verify:package
```

Normal tests build the package and run Vitest. Interaction tests use jsdom; retained static/DOM contract checks also run through Vitest. Stories are discovered only from the separate mirrored `src/stories/components` tree. The coverage check derives component exports from canonical modules and verifies each has its own story.

`pnpm pack:release` creates a versioned artifact under artifacts. `verify:package` checks fresh pnpm/npm installs, declarations, public imports, compatibility subpaths, CSS, LICENSE and third-party notices. Nothing is published automatically. Relay360 consumes this tarball using its existing update:ui importer, never source aliases or copied theme files.

## Independent modes and palettes

`ModeSwitcher` selects Light, Dark or System. `ThemeSwitcher` selects a palette's primary and secondary accents without changing mode. Relay360 consumes only ModeSwitcher and keeps the default Emerald palette. ThemeRoot accepts `palettes`, `defaultPalette`, controlled `palette`/`onPaletteChange`, and a separate `paletteStorageKey`. Palette options have an id, label, and light/dark token sets (primary, primaryForeground, primaryHover, primarySoft, secondary, secondaryForeground, secondarySoft), validated as hex colors. The included Indigo-and-cyan alternative passes the text/accent contrast checks in both modes.

```tsx
import {ThemeRoot, ModeSwitcher, ThemeSwitcher, defaultPalettes} from '@accord360/ui';
<ThemeRoot palettes={defaultPalettes} storageKey="app-mode" paletteStorageKey="app-palette">
  <ModeSwitcher />
  <ThemeSwitcher />
</ThemeRoot>
```

ThemeSwitcher now has the requested palette semantics. The old native mode-selector implementation, export and story were removed at the user's direction. Providers/hooks are non-visual code; NavGroup remains a semantic navigation grouping that hosts registry-backed NavItem links, with no artificial interactive primitive. Other custom controls use canonical registry constituents: button/card/badge adapters, semantic fields/native selects, tables, popover/radio mode and palette pickers, navigation links, page-header parts and the console menu button.

## Auth360 component review (0.5.0)

Start Storybook with `pnpm storybook` and open
[Review → Shared components](http://localhost:6006/?path=/story/review-shared-components--overview).
The review gallery groups forms, feedback/actions and navigation/layout, with
light/dark and Emerald/Indigo/Amber/Slate previews. Every canonical component has
an individual story in the mirrored tree.

The [complete Auth360 source inventory and adoption mapping](docs/auth360-component-coverage.md)
records existing equivalents, new controls, API differences and host-owned
behavior. New generic compositions include CopyValue, SecretInput,
LabeledTextField, ChoiceField, BooleanField, SelectionForm, FormFailure,
ActionDialog, DetailActionDialog, SectionPanel, ContextSwitcher,
ConsoleBreadcrumb, SidebarAccount and ProviderButton. Scoped Sidebar and Toaster
adapters preserve portal appearance. Raw registry additions cover dialogs,
menus, rich selects, checkboxes, textarea, breadcrumbs, avatars, sheets, tooltips,
resizable panels, scrolling, pagination, loading and sidebar primitives.

No Auth360 import was migrated. Native secret fields also have a server-safe
`@accord360/ui/secret-input` entry. Existing Button, Select, TextField, Panel,
ConsoleShell and form/table compatibility exports retain their APIs.

For repeatable browser review, serve `storybook-static` locally after
`pnpm build:storybook`, then run `pnpm check:storybook:browser` (Chromium required;
install it with `pnpm exec playwright install chromium` when needed).
`STORYBOOK_URL` can select another local Storybook address. This renders every
story and checks representative keyboard, focus, clipboard, password, async save,
appearance, mobile and WCAG A/AA behavior.

## Languages, direction and local time

`LanguageSwitcher` is the shared native language control. Import it from
`@accord360/ui`, or use the server-safe `@accord360/ui/language-switcher` entry
for hosted documents. Import `@accord360/ui/theme.css` and render inside an
`a360-root` theme scope (normally `ThemeRoot`). It composes the registry
NativeSelect with an external muted translate icon and one chevron, matching
the platform homepage pattern. The 36px-high outlined select reserves 36px for
its chevron with a 12px inset, and stays within narrow containers.

```tsx
<LanguageSwitcher
  label="Language"
  value={locale}
  options={languages.map(language => ({
    value: language.code, label: language.nativeName, lang: language.code,
  }))}
  onValueChange={switchLocale}
/>
```

`label` is the localized accessible name; `value` is host-controlled. Options
accept `value`, `label`, optional `lang`, `dir` and `disabled`. Native select
attributes such as `id`, `name`, `form`, `disabled`, `dir`, `aria-describedby`,
and data attributes pass through; `className` styles the select. The host owns
catalogs, navigation, validation, persistence and loading/error feedback.
No provider or browser storage is required by the control.

For static hosted HTML, put the same component in a host-owned form:

```tsx
<form action="/locale" method="post" data-locale-auto-submit>
  {/* Host-owned CSRF and return-path fields go here. */}
  <LanguageSwitcher label={languageLabel} name="locale" value={locale}
    options={languageOptions} fallbackLabel={changeLanguageLabel} />
</form>
```

The server renders the selected option. `fallbackLabel` adds a `noscript`
submit button; it also respects an explicit `form` id and disabled state.
Hosts can attach a change listener to `select[data-language-select]` and call
its form's `requestSubmit()` in non-hydrated documents. Hydrated consumers use
`onValueChange(value)` instead. The library ships no auto-submit script or
application-specific preference logic. A hosted form must accept the submitted
locale and preserve the other host-owned fields. Do not nest this form in a
credential form.

Build a local artifact with `pnpm verify:package` (or `pnpm pack:release` after
verification): `artifacts/accord360-ui-0.5.0.tgz`. Refresh the consumer's existing
versioned tarball dependency and lockfile using its normal importer. No source
alias, copied control, or publication is needed.
After building Storybook, `node scripts/check-language-switcher.mjs` runs focused
browser checks for keyboard selection, narrow layouts, direction, the single
chevron, and form submission with JavaScript disabled.

English is the default. `I18nProvider` accepts a locale, optional direction and
partial app-supplied message catalog. `ThemeRoot` and portal adapters apply
scoped language/direction; explicit component labels remain authoritative.
Review the **Internationalization** stories for pseudolocalized and RTL examples.

`DateTime` renders real instants in the browser's configured IANA time zone,
resolving it after hydration with a stable initial placeholder. `CalendarDate`
preserves date-only values across zones. Stored/API values and durations are
unchanged. See [internationalization and browser time](docs/internationalization.md)
for the catalog, native password labels, formatting helpers, SSR behavior and
verification.

## Maintaining releases

Use `pnpm changeset` to record a consumer-facing change and `pnpm changeset:status`
to inspect pending bumps. `pnpm version:packages` prepares the next package version
and CHANGELOG.md for review; it does not publish. Development/release tooling uses
Node 24 and the pinned pnpm version. The library's consumer Node requirement is
unchanged.

GitHub Actions validates pull requests and `main`. Push a new `v<version>` tag,
or run **Publish shared UI to GitHub Packages** manually with an existing tag.
Both validate the exact tagged commit before publishing its verified archive to
GitHub Packages with the built-in `GITHUB_TOKEN`; a GitHub Release is optional.
The existing Release-published trigger is also supported. No personal package
write token is needed. See the [maintainer release recipe](docs/releasing.md)
for version preparation, manual/tag publication, registry authentication,
prereleases and failure recovery.
