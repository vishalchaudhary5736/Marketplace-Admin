import type { ReactNode } from "react";

type Props = {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export const Card = ({ title, action, children, className = "" }: Props) => (
  <section className={`rounded-xl border border-line bg-card p-4 ${className}`}>
    {(title || action) && (
      <header className={`mb-4 flex items-center justify-between ${className}`}>
        {title && <h2 className="font-semibold">{title}</h2>}
        {action}
      </header>
    )}
    {children}
  </section>
);
