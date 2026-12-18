import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const tones = {
  warning: "bg-warning/15 text-warning",
  danger: "bg-danger/15 text-danger",
  info: "bg-accent/15 text-accent",
  neutral: "bg-card-hover text-fg",
};

type Props = {
  count: number;
  title: string;
  subtitle: string;
  tone: keyof typeof tones;
  to: string;
};

export const AttentionItem = ({ count, title, subtitle, tone, to }: Props) => (
  <Link
    to={to}
    className="flex items-center gap-3 rounded-lg border border-line p-3 hover:bg-card-hover"
  >
    <span
      className={`grid h-7 w-7 place-items-center rounded-md text-xs font-semibold ${tones[tone]}`}
    >
      {count}
    </span>
    <div className="flex-1">
      <p className="text-xs font-medium">{title}</p>
      <p className="text-[11px] text-muted">{subtitle}</p>
    </div>
    <ChevronRight size={14} className="text-muted" />
  </Link>
);
