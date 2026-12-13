import { test, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  ThemeRoot,
  ModeSwitcher as ThemeControl,
  AppearancePicker,
  ThemeSwitcher,
  defaultPalettes,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TextField,
} from "../dist/index.js";
beforeEach(() => localStorage.clear());
test("compatibility imports use one picker with exactly two controls", async () => {
  const user = userEvent.setup();
  expect(ThemeControl).toBe(AppearancePicker);
  expect(ThemeSwitcher).toBe(AppearancePicker);
  const view = render(<ThemeRoot><AppearancePicker /></ThemeRoot>);
  await user.tab();
  await user.keyboard("{Enter}");
  const panel = screen.getByRole("dialog", { name: "Appearance" });
  expect(panel.querySelectorAll("button,select,input")).toHaveLength(2);
  expect(document.activeElement).toBe(screen.getByRole("switch"));
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole("combobox"));
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Appearance" }));
  expect(view.container.querySelector(".a360-root")?.getAttribute("data-accord-theme")).toBe("system");
});

test("disabled appearance trigger cannot expose the mode picker", async () => {
  const user = userEvent.setup();
  render(
    <ThemeRoot>
      <ThemeControl disabled />
    </ThemeRoot>,
  );
  await user.click(screen.getByRole("button", { name: "Appearance" }));
  expect(screen.queryByRole("radiogroup")).toBeNull();
});
test("shared tabs preserve force-mounted draft inputs while keyboard navigation changes the visible panel", async () => {
  const user = userEvent.setup();
  render(
    <ThemeRoot>
      <Tabs defaultValue="build">
        <TabsList aria-label="Editor">
          <TabsTrigger value="build">Build</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="disabled" disabled>
            Disabled
          </TabsTrigger>
        </TabsList>
        <TabsContent value="build" forceMount>
          <TextField aria-label="Draft" />
        </TabsContent>
        <TabsContent value="preview">Preview content</TabsContent>
      </Tabs>
    </ThemeRoot>,
  );
  await user.type(
    screen.getByRole("textbox", { name: "Draft" }),
    "Unsaved subject",
  );
  screen.getByRole("tab", { name: "Build" }).focus();
  await user.keyboard("{ArrowRight}");
  expect(
    screen.getByRole("tab", { name: "Preview" }).getAttribute("aria-selected"),
  ).toBe("true");
  await user.keyboard("{Home}");
  expect(
    (screen.getByRole("textbox", { name: "Draft" }) as HTMLInputElement).value,
  ).toBe("Unsaved subject");
});
test("central exports and compatibility subpaths resolve to canonical modules", async () => {
  const root = await import("../dist/index.js");
  const form = await import("@accord360/ui/form");
  const table = await import("@accord360/ui/table");
  expect(root.useAppForm).toBe(form.useAppForm);
  expect(root.DataTable).toBe(table.DataTable);
  expect(root.TablePagination).toBe(table.TablePagination);
  expect(root.Panel).toBe(root.Card);
  for (const name of [
    "RegistryButton",
    "Input",
    "Label",
    "Badge",
    "Popover",
    "RadioGroup",
    "ThemeControl",
  ])
    expect(root).toHaveProperty(name);
});

test("changing accent keeps the system preference until explicitly toggled", async () => {
  const user = userEvent.setup();
  render(<ThemeRoot storageKey="mode" paletteStorageKey="palette"><AppearancePicker /></ThemeRoot>);
  await user.click(screen.getByRole("button", { name: "Appearance" }));
  await user.selectOptions(screen.getByRole("combobox"), "indigo");
  expect(localStorage.getItem("mode")).toBeNull();
  expect(localStorage.getItem("palette")).toBe("indigo");
  const toggle = screen.getByRole("switch");
  await user.click(toggle);
  await user.click(toggle);
  expect(localStorage.getItem("mode")).toBe("light");
  expect(localStorage.getItem("palette")).toBe("indigo");
});

test("configured palettes validate colors and an alternate palette keeps usable contrast", () => {
  const luminance = (color: string) => {
    const channels = [1, 3, 5]
      .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  const contrast = (a: string, b: string) => {
    const x = luminance(a),
      y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  for (const palette of defaultPalettes)
    for (const mode of ["light", "dark"] as const) {
      const colors = palette[mode];
      expect(
        contrast(colors.primary, colors.primaryForeground),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(colors.secondary, colors.secondaryForeground),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrast(colors.secondary, colors.secondarySoft),
      ).toBeGreaterThanOrEqual(4.5);
    }
  const custom = {
    ...defaultPalettes[1],
    id: "custom",
    label: "Custom palette",
  };
  const view = render(
    <ThemeRoot palettes={[custom]} defaultPalette="custom">
      <ThemeSwitcher />
    </ThemeRoot>,
  );
  expect(
    view.container
      .querySelector(".a360-root")
      ?.getAttribute("data-accord-palette"),
  ).toBe("custom");
});

test("controlled mode remains authoritative while requesting a change", async () => {
  const user = userEvent.setup();
  const requested: string[] = [];
  const view = render(
    <ThemeRoot theme="light" onThemeChange={(value) => requested.push(value)}>
      <ThemeControl />
    </ThemeRoot>,
  );
  await user.click(screen.getByRole("button", { name: "Appearance" }));
  await user.click(screen.getByRole("switch", { name: "Dark mode" }));
  expect(requested).toEqual(["dark"]);
  expect(
    view.container
      .querySelector(".a360-root")
      ?.getAttribute("data-accord-theme"),
  ).toBe("light");
});

test("combined picker keeps mode and accent independent and restores focus", async () => {
  const user = userEvent.setup();
  const picker = (
    <ThemeRoot storageKey="mode" paletteStorageKey="accent" defaultTheme="light">
      <AppearancePicker />
    </ThemeRoot>
  );
  const view = render(picker);
  const trigger = screen.getByRole("button", { name: "Appearance" });
  await user.click(trigger);
  const toggle = screen.getByRole("switch", { name: "Dark mode" });
  toggle.focus();
  await user.keyboard(" ");
  expect(toggle.getAttribute("aria-checked")).toBe("true");
  const accent = screen.getByRole("combobox", { name: "Accent" });
  await user.selectOptions(accent, "indigo");
  expect(localStorage.getItem("mode")).toBe("dark");
  expect(localStorage.getItem("accent")).toBe("indigo");
  expect(screen.getByRole("dialog").getAttribute("data-accord-palette")).toBe("indigo");
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(trigger);
  view.unmount();
  render(picker);
  await user.click(screen.getByRole("button", { name: "Appearance" }));
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("true");
  expect((screen.getByRole("combobox") as HTMLSelectElement).value).toBe("indigo");
});
