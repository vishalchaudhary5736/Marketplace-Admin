import type { ReactNode } from "react";

type Props = {
  title?: string;
  subTitle?: string;
  children: ReactNode;
  className?: string;
  key?: string;
};

export const CustomCard = ({
  title,
  subTitle,
  children,
  className = "",
  key,
}: Props) => (
  <section
    key={key}
    className={`rounded-xl border border-line bg-card p-4 ${className}`}
  >
    <p className="text-[#A3ABB6] text-sm">{title}</p>
    {children}
    <p className="text-[#A3ABB6] text-sm">{subTitle}</p>
  </section>
);
