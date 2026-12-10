# Auth360 component coverage and review

## Review first

Run `pnpm storybook`, then open **Review → Shared components → Overview** at
<http://localhost:6006/?path=/story/review-shared-components--overview>.
The gallery has Controls & forms, Feedback & actions, and Navigation & layout
sections. Individual **Accord360** and **shadcn** stories expose contextual parts,
controlled interactions, disabled/error/empty variants, native fields and
clipboard presentation. Theme and palette toolbar choices apply independently.
The gallery also has explicit Dark Indigo, Amber and Slate examples.

This is a library delivery for review. No Auth360 source or imports were changed.
The reference was read directly from
`/Users/akshaypc/Developer/auth360/packages/identity-core-ui/src` on 2026-12-09,
including existing uncommitted work. The platform, customer identity UI,
customer identity console package and retained legacy console were inspected
for usage. The library work lives in an isolated Accord360 UI worktree.

## Complete source inventory

Import intended controls from `@accord360/ui`. “Existing” means a shared
canonical equivalent was already present; it does not promise identical props.
Names in the first column refer to files in Auth360's `src/components` unless
marked as index exports.

| Auth360 source | Shared equivalent | Coverage / adoption detail |
| --- | --- | --- |
| `alert-dialog` | `AlertDialog` and parts | Added official registry; confirmation and cancellation |
| `appearance-controls` | `ModeSwitcher`, `ThemeSwitcher` | Existing canonical appearance controls; host retains native POST/cookie adapter |
| `badge` | `Badge` | Existing registry primitive |
| `breadcrumb` | `Breadcrumb` and parts | Added official registry |
| `button` | `RegistryButton` | Existing registry API; existing `Button` keeps Accord360 variants |
| `checkbox` | `Checkbox` | Added official registry; checked, disabled and keyboard states |
| `console-breadcrumb` | `ConsoleBreadcrumb` | Added reusable composition; linked/current and long labels |
| `context-switcher` | `ContextSwitcher` | Added controlled presentation; host performs navigation |
| `copy-value` | `CopyValue` | Added compact/labeled/multiline/native presentation; failure fallback and stale completion handling |
| `detail-action-dialog` | `DetailActionDialog` | Added render callback for explicit dismissal |
| `dialog` | `Dialog` and parts | Added official registry; focus containment/restoration |
| `dropdown-menu` | `DropdownMenu` and parts | Added official registry; disabled/check/radio/submenu examples |
| `field` | `Field` and parts | Existing registry; scoped label/help/error presentation |
| `form-failure` | `FormFailure` | Added conflict confirmation; entries stay host-owned |
| `form-fields`: TextField | `LabeledTextField` | Added small composition over existing `FormField` and `TextField`; keeps label/errors/description props |
| `form-fields`: ChoiceField | `ChoiceField` | Added controlled rich select; help/error relationships |
| `form-fields`: BooleanField | `BooleanField` | Added controlled checkbox; help/error relationships |
| `input` | `Input` or `TextField` | Existing; `TextField` participates in `FormField` context |
| `label` | `Label` | Existing registry |
| `pagination` | `Pagination` and parts | Added official registry; existing `TablePagination` remains separate |
| `popover` | `Popover` and parts | Existing registry |
| `resizable` | `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` | Added official registry; horizontal/vertical and keyboard separator APIs |
| `scroll-area` | `ScrollArea`, `ScrollBar` | Added official registry |
| `secret-input` | `SecretInput`, `secretVisibilityScript` | Added native field and value-blind enhancement; direct server-safe `@accord360/ui/secret-input` entry |
| `select` | `RegistrySelect` and `Select*` parts | Added rich registry API; existing `Select` remains native |
| `selection-form` | `SelectionForm` | Added async submission, empty validation, pending/result/error behavior; no feature operations |
| `separator` | `Separator` | Existing registry |
| `sheet` | `Sheet` and parts | Added official registry; responsive sheet examples |
| `sidebar-account` | `SidebarAccount` | Added account presentation with host-provided sign-out control |
| `sidebar` | `SidebarProvider`, `Sidebar`, other `Sidebar*` parts | Added official registry plus small scoped mobile-sheet adapter; raw `RegistrySidebar` also available |
| `skeleton` | `Skeleton` | Added official registry |
| `sonner` | `Toaster`, `toast` | Added registry toaster plus scoped mode/palette adapter; raw `RegistryToaster` available |
| `table` | `Table` and parts | Existing registry; `DataTable` remains the TanStack composition |
| `tabs` | `RegistryTabs` / `Tabs` and parts | Existing raw and compatibility APIs |
| `textarea` | `Textarea` | Added official registry |
| `theme-buttons` | `ModeSwitcher`, `ThemeSwitcher` | Existing canonical controls replace cycling palette UX; no second mode selector |
| index: ConsoleShell | `ConsoleShell`, sidebar and resizable parts | Existing shell uses `brand/navigation/header/sidebarFooter`; compose registry resizable panels for Auth360's split layout rather than copying a second shell |
| index: StatusBadge | `StatusBadge` | Existing control extended with `value`; explicit `tone` and children remain authoritative |
| index: Panel | `SectionPanel` | Added titled section/action composition; existing `Panel = Card` alias preserved |
| index: ActionDialog | `ActionDialog` | Added controlled dialog with destructive trigger presentation |
| index: ProviderSignInButton | `ProviderButton` | Added native provider submit presentation; host supplies name/icon/artwork rather than hardcoded Google URLs |
| `hooks/use-mobile` | Registry sidebar's mobile hook | Internal registry dependency; not another public viewport API |
| `lib/utils` | Shared internal `cn` utility | Existing canonical utility; no source copies for consumers |
| `lib/theme` | `ThemeRoot`, theme/palette types and hooks | Generic modes/palettes shared; cookie names and preference reading stay in Auth360 |
| `styles.css`, `theme.css` | `@accord360/ui/theme.css` | Scoped portable styles; no global reset. Application page/feature styles remain Auth360-owned |

## Ownership and adoption handoff

The reference checkout already contained active hosted sign-in edits and the
`clarify-hosted-customer-sign-in`, `define-platform-server-entitlements`, and
`refine-platform-first-server-experience` changes. This delivery neither applies
those specifications nor changes their task lists. Quotas, plan allowances,
provisioning status, authorization, routing, feature data and deployment content
remain in Auth360. Native logout/appearance endpoints, CSRF fields, CSP hashes,
cookie compatibility and unhydrated credential documents also stay in the host.

After Storybook review and a separate adoption decision:

1. Consume the versioned local `artifacts/accord360-ui-0.5.0.tgz`, not a source alias.
2. Start with low-risk primitives and leaf compositions. Replace imports by the
   mapping above, in a dedicated Auth360 change based on its then-current source.
   Do not run a blanket package-name replacement: Button, Select, TextField,
   Panel and ConsoleShell have deliberate API differences.
3. Keep shell navigation/permissions and server actions local. For split console
   layouts, compose the exported resizable/sidebar parts. Existing ConsoleShell
   supports its current responsive menu contract; it is not a drop-in replacement
   for Auth360's branded resizable shell.
4. Wrap hydrated surfaces in `ThemeRoot`, mapping the host's safe preferences to
   controlled `theme` and `palette`. Use separate mode/palette storage keys only
   when opting into browser persistence. Emerald remains the default.
5. Forward `useThemeAttributes()` to raw portaled content such as `DialogContent`,
   `AlertDialogContent`, `SelectContent`, `DropdownMenuContent`, `SheetContent` and
   `TooltipContent`. Custom compositions already do this. Use `Sidebar` and
   `Toaster` adapters for scoped appearance; raw Registry-prefixed versions retain
   upstream behavior. Keep the consumer's Tailwind source discovery when using
   additional raw registry utility layouts; portable styles cover the documented
   shared examples without a global Tailwind reset.
6. For non-hydrated password documents import from `@accord360/ui/secret-input`;
   emit the fixed script and recompute the host's CSP hash for its exact contents.
   Never pass a stored credential into hydrated state. `CopyValue native` exposes
   only the explicitly supplied value in selectable HTML; it does not fetch one.
7. Supply official provider artwork from the host. The generic `ProviderButton`
   does not ship Auth360's `/providers/*` assets or implement an identity provider.
8. Re-run Auth360 typechecks, native SSR/CSP and browser journeys on that adoption
   branch. No Auth360 deployment or live provider journey is claimed here.

The Auth360 applications need no changes to continue their parallel work. Review
of these components does not authorize migration, publishing, pushing or deployment.

## Shared internationalization and time display

The library also supplies optional English-default `I18nProvider` overrides,
scoped locale/direction, localized registry adapters, and browser-zone `DateTime`
plus zone-independent `CalendarDate`. See [the guide](internationalization.md).
These additions do not change Auth360 imports or its server/cookie/CSP ownership.
Native secret visibility labels are explicit props and their fixed script hash
must be recomputed during any later adoption.
