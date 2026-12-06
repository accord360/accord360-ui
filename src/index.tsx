"use client";
export * from "./components/accord-button.js";
export * from "./components/form-field.js";
export * from "./components/accord-card.js";
export * from "./components/status-badge.js";
export * from "./components/navigation.js";
export * from "./components/page-header.js";
export * from "./components/console-shell.js";
export * from "./components/theme-root.js";
export * from "./components/theme-switcher.js";
export * from "./components/accord-tabs.js";
export {
  ModeSwitcher,
  ModeSwitcher as ThemeControl,
} from "./components/mode-switcher.js";
export type {
  ModeSwitcherProps,
  ModeSwitcherProps as ThemeControlProps,
} from "./components/mode-switcher.js";

export { useTheme, usePalette, defaultPalettes } from "./theme.js";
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
