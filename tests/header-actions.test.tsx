import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HeaderActions } from "../dist/index.js";

test("slots preserve independent forms, host attributes and keyboard navigation", async () => {
  const user = userEvent.setup();
  const { container, rerender } = render(
    <HeaderActions className="custom" data-testid="actions"
      language={<form><select aria-label="Language" /></form>}
      appearance={<button>Appearance</button>}
      system={<form><button>System</button></form>}
      action={<a href="/login">Sign in</a>}
    />
  );
  expect(screen.getByTestId("actions").className).toBe("a360-header-actions custom");
  expect(container.querySelectorAll("form")).toHaveLength(2);
  expect(container.querySelector("form form")).toBeNull();
  for (const name of ["Language", "Appearance", "System", "Sign in"]) {
    await user.tab();
    expect(document.activeElement).toBe(name === "Language" ? screen.getByLabelText(name) : screen.getByText(name));
  }
  rerender(<HeaderActions appearance={<button>Appearance</button>} />);
  expect(container.querySelector(".a360-header-action")).toBeNull();
});
