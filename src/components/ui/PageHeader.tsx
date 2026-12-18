import type { ReactNode } from "react";

export const PageHeader = ({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) => (
  <div className="mb-5 flex items-start justify-between">
    <div>
      <h1 className="text-xl font-semibold">{title}</h1>
      {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
    </div>
    <div className="flex gap-2">{actions}</div>
  </div>
);
