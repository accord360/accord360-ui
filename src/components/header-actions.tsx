import type { ComponentPropsWithoutRef, ReactNode } from "react";

export interface HeaderActionsProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  language?: ReactNode;
  appearance?: ReactNode;
  system?: ReactNode;
  action?: ReactNode;
}

/** Place alongside the brand in a wrapping flex header. Slots can contain independent forms. */
export function HeaderActions({
  language, appearance, system, action, className, ...props
}: HeaderActionsProps) {
  return (
    <div {...props} className={["a360-header-actions", className].filter(Boolean).join(" ")}>
      {language != null && <div className="a360-header-language">{language}</div>}
      {(appearance != null || system != null) && (
        <div className="a360-header-appearance">
          {appearance}
          {system != null && <div className="a360-header-system">{system}</div>}
        </div>
      )}
      {action != null && <div className="a360-header-action">{action}</div>}
    </div>
  );
}
