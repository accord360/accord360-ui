# @accord360/ui

Version 0.1.0 is the shared React foundation for Accord360 applications. It provides reusable console components, theme tokens, and optional TanStack Form and Table integrations. Applications own routing, data, authentication, permissions, icons, and product workflows.

## Install in Relay360 or another app

The release artifact is `artifacts/accord360-ui-0.1.0.tgz` in this repository. Copy that file into the consuming repository as `vendor/accord360-ui-0.1.0.tgz`, then run its package manager:

```sh
pnpm add ./vendor/accord360-ui-0.1.0.tgz
# npm install ./vendor/accord360-ui-0.1.0.tgz
```

Commit the vendor tarball, package manifest, and lockfile in the consuming app. Its dependency should resolve to `file:vendor/accord360-ui-0.1.0.tgz`, not an absolute path, sibling checkout, workspace link, or registry version. For Docker, copy `vendor/` into the build context before the frozen dependency installation. Ensure `.dockerignore` allows it. A clean build needs the normal registry access/cache for React and other app dependencies, but needs no access to this source repository or private registry. Do not unpack or copy individual components into the app.

React and React DOM are peers (`^18.2.0 || ^19.0.0`); use the app's existing matching versions. The package is ESM only, includes declarations, and targets ES2020. The package targets Node 20+; the development gallery/test toolchain requires Node 22.22.2+, 24.15.0+, or 26+. Use pnpm 10.33.0. React 19 is verified here; React 18 is a supported API target but is not part of the current test matrix.

## Use

Import CSS once from the app's root entry or root layout, and wrap the console in `ThemeRoot`:

```tsx
import {
  ThemeRoot, ConsoleShell, NavGroup, NavItem, PageHeader,
  Card, CardBody, FormField, TextField, Select, Button, StatusBadge,
} from '@accord360/ui';
import '@accord360/ui/theme.css';

export function Dashboard() {
  return (
    <ThemeRoot theme="system">
      <ConsoleShell brand="Relay360" header="Workspace"
        navigation={
          <NavGroup label="Messenger">
            <NavItem href="/messenger" active>Overview</NavItem>
          </NavGroup>
        }>
        <PageHeader title="Messenger" actions={<StatusBadge tone="success">Connected</StatusBadge>} />
        <Card><CardBody>
          <form onSubmit={event => event.preventDefault()}>
            <FormField label="Display name" hint="Visible to your team.">
              <TextField name="displayName" required />
            </FormField>
            <FormField label="Channel">
              <Select name="channel"><option value="primary">Primary</option></Select>
            </FormField>
            <Button type="submit">Save</Button>
          </form>
        </CardBody></Card>
      </ConsoleShell>
    </ThemeRoot>
  );
}
```

See `examples/console.tsx` for a second complete composition. Consumers choose their form spacing and submit behavior.

## Public exports

All React components and their prop types are named exports from `@accord360/ui`:

| Export | Purpose |
| --- | --- |
| `ThemeRoot`, `ThemeRootProps`, `Theme` | Scoped typography and light, dark, or system theme; defaults to system |
| `Button`, `ButtonProps` | Primary, secondary, ghost, danger; sm/md size; loading and disabled states; defaults to `type="button"` |
| `FormField`, `FormFieldProps` | Label, hint, error, unique ID, and description association for one nested control |
| `TextField`, `TextFieldProps` | Native input with ref and standard input props |
| `Select`, `SelectProps` | Native select with ref; options supplied as children |
| `Card`, `Panel`, `CardProps`, `CardHeader`, `CardBody` | Bordered surface and optional sections; Panel aliases Card |
| `StatusBadge`, `StatusBadgeProps`, `StatusTone` | Neutral, success, warning, danger, info; status expressed as visible text |
| `NavItem`, `NavItemProps` | Native anchor; active state sets `aria-current="page"`; optional decorative icon |
| `NavGroup`, `NavGroupProps` | Named navigation section |
| `PageHeader`, `PageHeaderProps` | One page h1, description, and optional actions |
| `ConsoleShell`, `ConsoleShellProps` | Viewport shell, brand/header/actions, sidebar/footer, main and skip link |

`@accord360/ui/theme.css` exports the complete plain CSS foundation. `@accord360/ui/package.json` exposes package metadata. There is no implicit CSS import in JavaScript. CSS is marked as a side effect so bundlers preserve explicit style imports.

## Accessibility and integration

Use one `TextField` or `Select` per `FormField`. Its generated control ID connects the label, hint, and error. For a stable custom ID, put `id` on `FormField`; the field's ID takes precedence over a nested control ID. Additional `aria-describedby` IDs on the control are preserved. Standalone controls need an accessible label from the application. Supply `required` on the native control when needed; errors are application-controlled. Error messages use `role="alert"`.

Keep meaningful text in buttons and badges; supply an `aria-label` for icon-only buttons. Loading buttons retain their label and become disabled and busy. Badges do not announce automatically; opt into `role="status"` for actual live updates. Card headings and content semantics belong to the application.

`ConsoleShell` provides the page's main landmark and `PageHeader` provides an h1: do not nest them inside another main or use multiple page headers. Its content scrolls inside a viewport-sized layout. Below 760px the menu button toggles the same sidebar, which closes when a link is selected. It is a non-modal disclosure, not a dialog; it does not trap focus. Navigation is hidden from focus and accessibility APIs while closed via CSS. The header may wrap on narrow screens. Avoid placing interactive controls inside `NavItem`.

Native `href` navigation works with any React host. For TanStack client navigation, compose its `Link` directly inside `NavGroup` with `className="a360-nav-item"` and `aria-current="page"` when active; the shell also closes after these links are selected. Route matching stays in the app. No router provider is required by this package.

## TanStack Form

Install `@tanstack/react-form` (`^1.33.5`) to use `@accord360/ui/form`. The registered `TextField` binds a string field and displays validation errors after blur or a submit attempt. `SubmitButton` reflects the form's submission state.

```tsx
import { useAppForm } from '@accord360/ui/form';

export function ProjectForm({ save }: { save: (name: string) => Promise<void> }) {
  const form = useAppForm({
    defaultValues: { name: '' },
    onSubmit: async ({ value }) => save(value.name.trim()),
  });

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      void form.handleSubmit();
    }}>
      <form.AppField
        name="name"
        validators={{ onChange: ({ value }) => value.trim() ? undefined : 'Enter a project name.' }}
      >
        {(field) => <field.TextField label="Project name" />}
      </form.AppField>
      <form.AppForm>
        <form.SubmitButton pendingLabel="Saving…">Save project</form.SubmitButton>
      </form.AppForm>
    </form>
  );
}
```

## TanStack Table

Install `@tanstack/react-table` (`^8.21.3`) to use `@accord360/ui/table`. `DataTable` renders the instance's current row model, sortable headers, and empty state. `TablePagination` uses that same instance. Configure client-side or manual sorting and pagination in the app.

```tsx
import {
  createColumnHelper, getCoreRowModel, getSortedRowModel,
  getPaginationRowModel, useReactTable,
} from '@tanstack/react-table';
import { DataTable, TablePagination } from '@accord360/ui/table';

type Project = { id: string; name: string };
const column = createColumnHelper<Project>();
const columns = [column.accessor('name', { header: 'Name' })];

export function ProjectTable({ projects }: { projects: Project[] }) {
  const table = useReactTable({
    data: projects,
    columns,
    getRowId: (project) => project.id,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <>
      <DataTable table={table} caption="Projects" emptyMessage="No projects yet." />
      <TablePagination table={table} />
    </>
  );
}
```

## Theme customization

`ThemeRoot` scopes styles to `.a360-root`; importing the stylesheet does not reset the document. The host should normally remove its own body margin for a full viewport console. No font is fetched; Inter is used if the host provides it, otherwise system fonts apply. Avoid nesting theme roots; put the chosen root around the application and render portals inside it if they need its tokens.

Override `--a360-*` properties in a stylesheet loaded after the theme. For example:

```css
.my-console.a360-root {
  --a360-sidebar-width: 17rem;
  --a360-accent: #285ba0;
  --a360-accent-hover: #204b85;
  --a360-accent-text: white;
  --a360-accent-soft: #e8effb;
}
```

Available token families include `canvas`, `surface`, `muted-surface`, `text`, `muted`, `border`, `accent`, `accent-hover`, `accent-text`, `accent-soft`, `focus`, semantic `success/warning/danger/info` and their `-soft` backgrounds, `radius-sm/radius/radius-lg`, `space-1` through `space-6`, `sidebar-width`, `topbar-height`, `font`, and `font-mono`, all prefixed `--a360-`. Define overrides for both light and dark modes when changing colors, and preserve readable contrast. Success remains green independently of brand accent.

## Source and visual lineage

Auth360 was consulted read-only as visual reference, specifically:

- `apps/auth360-ui/src/features/platform-shell.tsx`
- `apps/auth360-ui/src/features/native-platform-shell.tsx`
- `apps/auth360-ui/src/styles/app.css`
- `packages/identity-core-ui/src/theme.css`

The shared ideas are calm green/neutral colors, compact form controls, grouped sidebar navigation, consistent header alignment, and an independently scrolling main pane. This implementation composes adapted official shadcn/ui primitives with original React console components and namespaced plain CSS. It includes no Auth-specific code, data, routes, or framework dependencies. This is an initial foundation, not a replacement for every existing Auth360 widget.

## Build, verify, and update

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm pack:release
```

Tests cover label/error associations, forwarded refs, safe button behavior, menu state/link dismissal, skip targets, and server rendering. `pnpm build` produces `dist/index.js`, `dist/index.d.ts`, and `dist/theme.css`; React stays external. `pnpm pack:release` rebuilds and writes the versioned tarball to `artifacts/`. Only dist, README, third-party notices, and package metadata are shipped, without source checkout links or build-time application dependencies.

For an update, change the version in `package.json`, regenerate the lockfile with `pnpm install --lockfile-only`, run the checks, and create a new tarball. Copy it to the app's vendor directory, install that new relative filename, and commit its manifest and lockfile changes. Keep released tarballs immutable and retain earlier versions while consumers depend on them. Nothing is published automatically.


## shadcn/ui foundation and Storybook

The official shadcn/ui [Button guidance](https://ui.shadcn.com/docs/components/radix/button)
and registry were verified for this implementation. `src/primitives/shadcn.tsx`
adapts real upstream Button, Input, Label, and Card patterns. Button uses CVA
variants and Radix Slot composition internally; FormField uses the Radix label
primitive. The original source snapshots and MIT license are retained under
`reference/shadcn/` and attribution ships in `THIRD_PARTY_NOTICES.md`. Accord360
maps the upstream utility classes to portable scoped CSS, so consumer apps do
not need Tailwind or a shadcn CLI setup. Future upstream updates should be
reviewed against those snapshots and re-tested, not blindly overwrite the public
wrappers. Select intentionally uses the browser's native accessible select.

```sh
pnpm storybook
# Open http://localhost:6006
pnpm build:storybook
# Optional: serve the production gallery
python3 -m http.server 6006 --directory storybook-static
```

The gallery contains primary and variant buttons, disabled/loading states,
editable/read-only/invalid/disabled fields, native selects, semantic statuses,
panels, and responsive dashboard compositions. Its toolbar selects light, dark,
or system mode; a separate dark dashboard story is also included. The
accessibility addon is enabled. Gallery tooling is development-only and is not
included in the npm tarball. `pnpm check` verifies types, component behavior, and
the gallery production build. Build warnings about client directives apply only
to the browser gallery bundle; the package's TypeScript build preserves them.

Run `pnpm verify:package` to rebuild the tarball, install it into a fresh temporary consumer, verify named exports, SSR and CSS resolution, and repeat installation with the consumer lockfile frozen. This check needs normal registry access or a populated package cache. The temporary consumer path is printed for inspection.
