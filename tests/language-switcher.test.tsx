import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import { act, useState } from "react";
import { LanguageSwitcher, ThemeRoot } from "../dist/index.js";
import { LanguageSwitcher as ServerLanguageSwitcher } from "@accord360/ui/language-switcher";

const options = [
  { value: "en", label: "English", lang: "en" },
  { value: "hi", label: "हिन्दी", lang: "hi" },
  { value: "ar", label: "العربية", lang: "ar", dir: "rtl" as const },
];

test("selection is controlled by the host and exposes localized native semantics", async () => {
  const user = userEvent.setup();
  const changed = vi.fn();
  const view = render(<LanguageSwitcher label="भाषा" value="en" options={options} onValueChange={changed} aria-describedby="hint" />);
  const select = screen.getByRole("combobox", { name: "भाषा" }) as HTMLSelectElement;
  await user.tab();
  expect(document.activeElement).toBe(select);
  await user.selectOptions(select, "hi");
  expect(changed).toHaveBeenCalledExactlyOnceWith("hi");
  expect(select.value).toBe("en");
  view.rerender(<LanguageSwitcher label="भाषा" value="hi" options={options} aria-describedby="hint" />);
  expect(select.value).toBe("hi");
  expect(select.getAttribute("aria-describedby")).toBe("hint");
  const arabic = screen.getByRole("option", { name: "العربية" });
  expect(arabic.lang).toBe("ar");
  expect(arabic.dir).toBe("rtl");
  expect(view.container.querySelectorAll('[data-slot="native-select-icon"]')).toHaveLength(1);
  expect(view.container.querySelector('[data-slot="native-select-icon"]')?.getAttribute("aria-hidden")).toBe("true");
});

test("disabled and empty controls cannot change the host value", async () => {
  const user = userEvent.setup();
  const changed = vi.fn();
  const view = render(<LanguageSwitcher label="Language" value="en" options={options} disabled onValueChange={changed} />);
  await user.selectOptions(screen.getByRole("combobox"), "hi");
  expect(changed).not.toHaveBeenCalled();
  view.rerender(<LanguageSwitcher label="Language" value="" options={[]} onValueChange={changed} />);
  expect((screen.getByRole("combobox") as HTMLSelectElement).disabled).toBe(true);
  view.rerender(<LanguageSwitcher label="Language" value="en" options={[options[0], { ...options[1], disabled: true }]} onValueChange={changed} />);
  await user.selectOptions(screen.getByRole("combobox"), "hi");
  expect(changed).not.toHaveBeenCalled();
});

test("the server entry preserves form ownership, selected value and no-JavaScript submission", () => {
  expect(ServerLanguageSwitcher).toBe(LanguageSwitcher);
  const html = renderToStaticMarkup(<div className="a360-root"><form id="locale" action="/preferences" method="post" />
    <ServerLanguageSwitcher label="Language" value="hi" options={options} name="locale" form="locale" id="language" fallbackLabel="भाषा बदलें" />
  </div>);
  expect(html).toMatch(/<noscript><button[^>]*type="submit"[^>]*form="locale"/);
  expect(html).toContain("भाषा बदलें");
  expect(html).not.toContain("<script");
  const host = document.createElement("div");
  host.innerHTML = html;
  document.body.append(host);
  const select = host.querySelector("select")!;
  expect(select.querySelector('option[value="hi"]')?.hasAttribute("selected")).toBe(true);
  expect(new FormData(select.form!).get("locale")).toBe("hi");
  select.value = "ar";
  expect(new FormData(select.form!).get("locale")).toBe("ar");
  host.remove();
});

test("hydration preserves the server value and the host can switch it without a visible submit button", async () => {
  function Example() {
    const [value, setValue] = useState("hi");
    return <ThemeRoot><LanguageSwitcher label="Language" value={value} options={options} onValueChange={setValue} fallbackLabel="Change language" /></ThemeRoot>;
  }
  const host = document.createElement("div");
  host.innerHTML = renderToStaticMarkup(<Example />);
  document.body.append(host);
  const errors = vi.fn();
  let root!: ReturnType<typeof hydrateRoot>;
  await act(async () => { root = hydrateRoot(host, <Example />, { onRecoverableError: errors }); });
  const select = screen.getByRole("combobox") as HTMLSelectElement;
  expect(select.value).toBe("hi");
  await userEvent.setup().selectOptions(select, "ar");
  expect(select.value).toBe("ar");
  expect(host.querySelector("button")).toBeNull();
  expect(errors).not.toHaveBeenCalled();
  await act(async () => root.unmount());
  host.remove();
});
