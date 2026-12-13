"use client";
export * from "./components/accord-button.js";
export * from "./components/form-field.js";
export * from "./components/accord-card.js";
export * from "./components/status-badge.js";
export * from "./components/navigation.js";
export * from "./components/page-header.js";
export * from "./components/console-shell.js";
export * from "./components/theme-root.js";
export * from "./components/accord-tabs.js";
// Compatibility names resolve to the same control.
export {
  AppearancePicker,
  AppearancePicker as ModeSwitcher,
  AppearancePicker as ThemeSwitcher,
  AppearancePicker as ThemeControl,
  type AppearancePickerProps,
  type AppearancePickerProps as ModeSwitcherProps,
  type AppearancePickerProps as ThemeSwitcherProps,
  type AppearancePickerProps as ThemeControlProps,
} from "./components/appearance-picker.js";

export { useTheme, usePalette, defaultPalettes, productPalettes, useDarkArtwork } from "./theme.js";
export type {
  Theme,
  ThemeContextValue,
  ThemePalette,
  PaletteColors,
  PaletteContextValue,
} from "./theme.js";
export { useAppForm } from "./components/form-binding.js";
export { DataTable, TablePagination } from "./components/data-table.js";
export type { DataTableProps } from "./components/data-table.js";
export { Button as RegistryButton } from "./components/ui/button.js";
export { Input } from "./components/ui/input.js";
export { Label } from "./components/ui/label.js";
export { Badge } from "./components/ui/badge.js";
export {
  Card as RegistryCard,
  CardHeader as RegistryCardHeader,
  CardContent,
  CardTitle,
  CardDescription,
  CardAction,
  CardFooter,
} from "./components/ui/card.js";
export {
  Tabs as RegistryTabs,
  TabsList as RegistryTabsList,
  TabsTrigger as RegistryTabsTrigger,
  TabsContent as RegistryTabsContent,
} from "./components/ui/tabs.js";
export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "./components/ui/popover.js";
export { RadioGroup, RadioGroupItem } from "./components/ui/radio-group.js";

export {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
} from "./components/ui/native-select.js";
export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
} from "./components/ui/field.js";
export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from "./components/ui/table.js";
export { Separator } from "./components/ui/separator.js";

// Auth360 reusable presentation. Existing compatibility names retain their API.
export * from "./components/copy-value.js";
export * from "./components/secret-input.js";
export * from "./components/form-failure.js";
export * from "./components/detail-action-dialog.js";
export * from "./components/action-dialog.js";
export * from "./components/section-panel.js";
export * from "./components/form-fields.js";
export * from "./components/selection-form.js";
export * from "./components/context-switcher.js";
export * from "./components/language-switcher.js";
export * from "./components/sidebar-account.js";
export * from "./components/console-breadcrumb.js";
export { useThemeAttributes } from "./lib/use-theme-attributes.js";
export * from "./components/ui/textarea.js";
export * from "./components/ui/checkbox.js";
export { Select as RegistrySelect, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator, SelectScrollUpButton, SelectScrollDownButton } from "./components/ui/select.js";
export * from "./components/ui/dropdown-menu.js";
export { Dialog, DialogTrigger, DialogPortal, DialogClose, DialogHeader, DialogTitle, DialogDescription, DialogOverlay, DialogContent as RegistryDialogContent, DialogFooter as RegistryDialogFooter } from "./components/ui/dialog.js";
export { DialogContent, DialogFooter, SheetContent } from "./components/localized-overlays.js";
export * from "./components/ui/alert-dialog.js";
export * from "./components/ui/tooltip.js";
export * from "./components/ui/resizable.js";
export * from "./components/ui/scroll-area.js";
export { Sheet, SheetTrigger, SheetClose, SheetHeader, SheetFooter, SheetTitle, SheetDescription, SheetContent as RegistrySheetContent } from "./components/ui/sheet.js";
export { PaginationContent, PaginationItem, PaginationLink, Pagination as RegistryPagination, PaginationPrevious as RegistryPaginationPrevious, PaginationNext as RegistryPaginationNext, PaginationEllipsis as RegistryPaginationEllipsis } from "./components/ui/pagination.js";
export { Pagination, PaginationPrevious, PaginationNext, PaginationEllipsis, Breadcrumb, BreadcrumbEllipsis, SidebarTrigger, SidebarRail } from "./components/localized-navigation.js";
export * from "./components/ui/skeleton.js";
export { BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Breadcrumb as RegistryBreadcrumb, BreadcrumbEllipsis as RegistryBreadcrumbEllipsis } from "./components/ui/breadcrumb.js";
export * from "./components/ui/avatar.js";
export { Sidebar as RegistrySidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail as RegistrySidebarRail, SidebarSeparator, SidebarTrigger as RegistrySidebarTrigger, useSidebar } from "./components/ui/sidebar.js";
export { Sidebar } from "./components/sidebar.js";
export { Toaster as RegistryToaster } from "./components/ui/sonner.js";
export { Toaster } from "./components/toaster.js";
export { toast } from "sonner";
export { ProviderButton } from "./components/provider-button.js";
export { I18nProvider, useI18n, createI18n, englishMessages } from "./i18n.js";
export type { I18nOptions, I18nValue, TextDirection, MessageKey, MessageOverrides, UIMessages } from "./i18n.js";
export { DateTime, CalendarDate, useBrowserTimeZone } from "./components/date-time.js";
export type { DateTimeProps } from "./components/date-time.js";
export { formatInstant, formatCalendarDate } from "./lib/date-format.js";

export { useHeroSequence } from "./lib/use-hero-sequence.js";
export * from "./components/header-actions.js";
