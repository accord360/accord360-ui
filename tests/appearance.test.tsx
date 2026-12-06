import { test, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  ThemeRoot,
  ModeSwitcher as ThemeControl,
  ThemeSwitcher,
  defaultPalettes,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  TextField,
} from "../dist/index.js";
beforeEach(() => localStorage.clear());
test("appearance modes have accessible names, persist selection and restore it on remount", async () => {
  const user = userEvent.setup();
  let view = render(
    <ThemeRoot storageKey="unit-theme">
      <ThemeControl />
    </ThemeRoot>,
  );
  await user.click(screen.getByRole("button", { name: "Appearance" }));
  expect(
    screen.getAllByRole("radio").map((el) => el.getAttribute("aria-label")),
  ).toEqual(["System", "Light", "Dark"]);
  for (const mode of ["Dark", "Light", "System"]) {
    await user.click(screen.getByRole("radio", { name: mode }));
    expect(
      view.container
        .querySelector(".a360-root")
        ?.getAttribute("data-accord-theme"),
    ).toBe(mode.toLowerCase());
    expect(localStorage.getItem("unit-theme")).toBe(mode.toLowerCase());
  }
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Appearance" }),
  );
  view.unmount();
  localStorage.setItem("unit-theme", "dark");
  view = render(
    <ThemeRoot storageKey="unit-theme">
      <ThemeControl />
    </ThemeRoot>,
  );
  expect(
    view.container
      .querySelector(".a360-root")
      ?.getAttribute("data-accord-theme"),
  ).toBe("dark");
});
test("keyboard mode navigation selects the focused mode and Escape returns focus", async () => {
  const user = userEvent.setup();
  render(
    <ThemeRoot>
      <ThemeControl />
    </ThemeRoot>,
  );
  await user.tab();
  await user.keyboard("{Enter}");
  screen.getByRole("radio", { name: "System" }).focus();
  await user.keyboard("{ArrowRight}");
  expect(
    screen.getByRole("radio", { name: "Light" }).getAttribute("aria-checked"),
  ).toBe("true");
  await user.keyboard("{End}");
  expect(
    screen.getByRole("radio", { name: "Dark" }).getAttribute("aria-checked"),
  ).toBe("true");
  await user.keyboard("{Home}");
  expect(
    screen.getByRole("radio", { name: "System" }).getAttribute("aria-checked"),
  ).toBe("true");
  await user.keyboard("{Escape}");
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: "Appearance" }),
  );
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

test("palette selection persists separately and does not change Light/Dark/System mode", async () => {
  const user = userEvent.setup();
  const view = render(
    <ThemeRoot
      defaultTheme="dark"
      storageKey="mode"
      paletteStorageKey="palette"
    >
      <ThemeControl />
      <ThemeSwitcher />
    </ThemeRoot>,
  );
  await user.click(screen.getByRole("button", { name: "Color palette" }));
  await user.click(screen.getByRole("radio", { name: "Indigo and cyan" }));
  const root = view.container.querySelector(".a360-root")!;
  expect(root.getAttribute("data-accord-palette")).toBe("indigo");
  expect(root.getAttribute("data-accord-theme")).toBe("dark");
  expect(localStorage.getItem("palette")).toBe("indigo");
  expect(localStorage.getItem("mode")).toBeNull();
  await user.keyboard("{Escape}");
  await user.click(screen.getByRole("button", { name: "Appearance" }));
  await user.click(screen.getByRole("radio", { name: "System" }));
  expect(root.getAttribute("data-accord-palette")).toBe("indigo");
  expect(localStorage.getItem("mode")).toBe("system");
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
  await user.click(screen.getByRole("radio", { name: "Dark" }));
  expect(requested).toEqual(["dark"]);
  expect(
    view.container
      .querySelector(".a360-root")
      ?.getAttribute("data-accord-theme"),
  ).toBe("light");
});
