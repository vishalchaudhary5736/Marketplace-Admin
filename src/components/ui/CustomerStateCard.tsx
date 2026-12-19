type Props = {
  label: string;
  value: number | string;
  trend?: "up" | "down";
  note?: string; // "vs previous period"
};

export const CustomerStatCard = ({
  label,
  value,
  trend,
  note = "vs previous period",
}: Props) => (
  <div className="rounded-xl border border-line bg-card p-4">
    <p className="text-xs text-muted">{label}</p>
    <p className="mt-2 text-2xl font-semibold">{value}</p>
    <p className="mt-1 text-[11px] text-muted">
      {trend === "up" && <span className="text-success">▲</span>} {note}
    </p>
  </div>
);
