# Accord360 UI agent guide

## Source ownership
- Official shadcn registry primitives belong in `src/components/ui/`. Fetch them with the configured, pinned official CLI using `pnpm ui:add <component> --yes`; this normalizes package-local NodeNext utility imports. Do not maintain parallel registry implementations or source snapshots.
- Custom Accord360 controls, compatibility prop adapters and compositions belong directly in `src/components/`. Keep adapters small; do not label application-specific compositions as registry components.
- Theme context/types/hooks stay in `src/theme.tsx`; scoped tokens and portable styling stay in `src/theme.css`. Utilities belong in `src/lib/`.
- `src/index.tsx` is the central public API. Export intended components and use distinct Registry-prefixed names where public compatibility names collide. Preserve `@accord360/ui/form` and `/table` through the package export map targeting canonical compiled modules; do not add redundant source barrels.

## Stories and tests
- Mirror registry stories in `src/stories/components/ui/` and custom stories in `src/stories/components/`, one story file per canonical component. Keep stories outside implementation directories. Compatibility aliases share their canonical story. Contextual fixtures may compose related controls but must not create duplicate implementations.
- Vitest unit/component tests live in root `tests/`. Use jsdom for interactions and appropriate Node tests for static contracts. Test behavior, keyboard/focus, accessibility relationships, controlled props, persistence and failure paths. Preserve useful existing coverage when migrating tests.
- Run `pnpm typecheck`, `pnpm test`, `pnpm check:stories`, `pnpm build:storybook`, and `pnpm verify:package` for changes affecting the public package.

## Distribution and consumers
- Use the existing versioned local tarball release workflow; never publish or push without authorization. Keep lockfiles, package exports, declarations and artifact provenance coherent.
- Preserve consumer props and import compatibility, including Relay360 and Auth360. Do not edit the Auth360 reference checkout as part of shared UI changes.
- Keep root MIT LICENSE and upstream shadcn MIT attribution in THIRD_PARTY_NOTICES.md; verify license and notices are included in the packed artifact.

## Mode and palette controls
- ModeSwitcher is the canonical Light/Dark/System control. ThemeSwitcher chooses primary/secondary palettes independently. ThemeControl is only a compatibility alias of ModeSwitcher; do not reintroduce the removed legacy selector.
- Keep mode storageKey and paletteStorageKey independent. Preserve Emerald defaults for Relay360; test alternate palettes in both light/dark modes.
- All visual custom controls compose suitable canonical registry primitives where applicable. Providers/hooks have no visual primitive; semantic layout/grouping must not gain artificial interactive wrappers.
