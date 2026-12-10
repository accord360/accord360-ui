import { useId, type ReactNode } from "react";
import { Card, CardHeader, CardBody } from "./accord-card.js";
/** Named separately to preserve the existing Panel = Card compatibility alias. */
export function SectionPanel({ title, description, children, action }: {
  title: string; description?: string; children: ReactNode; action?: ReactNode;
}) {
  const id = useId();
  return <section aria-labelledby={id}><Card>
    <CardHeader className="a360-panel-heading"><div><h2 id={id}>{title}</h2>{description && <p className="a360-hint">{description}</p>}</div>{action}</CardHeader>
    <CardBody>{children}</CardBody>
  </Card></section>;
}
