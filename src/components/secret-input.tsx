import type { ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button.js";
import { Input } from "./ui/input.js";

/** Uncontrolled credential input. Hosts enhance visibility without owning its value. */
export function SecretInput({
  id,
  label,
  showLabel = `Show ${label.toLowerCase()}`,
  hideLabel = `Hide ${label.toLowerCase()}`,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { id: string; label: string; showLabel?: string; hideLabel?: string }) {
  return (
    <div className="a360-secret secret-field" data-secret-field>
      <Input {...props} id={id} type="password" />
      <Button
        variant="ghost"
        disabled={props.disabled}
        type="button"
        className="secret-toggle"
        data-secret-toggle
        data-show-label={showLabel}
        data-hide-label={hideLabel}
        aria-label={showLabel}
        aria-controls={id}
        aria-pressed="false"
        hidden
      >
        <span data-secret-show>
          <Eye size={18} />
        </span>
        <span data-secret-hide hidden>
          <EyeOff size={18} />
        </span>
      </Button>
    </div>
  );
}

/** Fixed, value-blind enhancement, authorized by a CSP hash in native documents. */
export const secretVisibilityScript = `(() => {
  const buttons = document.querySelectorAll("[data-secret-toggle]");
  const setVisibility = (button, input, show) => {
    input.type = show ? "text" : "password";
    button.setAttribute("aria-pressed", String(show));
    button.setAttribute("aria-label", show ? button.dataset.hideLabel : button.dataset.showLabel);
    button.querySelector("[data-secret-show]").hidden = show;
    button.querySelector("[data-secret-hide]").hidden = !show;
  };
  buttons.forEach(button => {
    const input = button.closest("[data-secret-field]").querySelector("input");
    setVisibility(button, input, false);
    button.hidden = false;
    button.addEventListener("click", () => setVisibility(button, input, input.type === "password"));
  });
  window.addEventListener("pageshow", () => buttons.forEach(button =>
    setVisibility(button, button.closest("[data-secret-field]").querySelector("input"), false)));
})();`;
