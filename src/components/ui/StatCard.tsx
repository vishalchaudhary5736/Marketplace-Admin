type Props = {
  label: string;
  value: string;
  delta: string; // "12.4%" or "6 new"
  trend?: "up" | "down";
  note?: string; // "vs previous period"
};

export const StatCard = ({
  label,
  value,
  delta,
  trend,
  note = "vs previous period",
}: Props) => (
  <div className="rounded-xl border border-line bg-card p-4">
    <p className="text-xs text-muted">{label}</p>
    <p className="mt-2 text-2xl font-semibold">{value}</p>
    <p className="mt-1 text-[11px] text-muted">
      <span
        className={trend && trend === "up" ? "text-success" : "text-danger"}
      >
        {trend === "up" ? "▲" : "▼"} {delta ? "" : ""}
        {trend === "down" ? "▲" : "▼"} {delta ? "" : ""}
      </span>{" "}
      {note}
    </p>
  </div>
);
