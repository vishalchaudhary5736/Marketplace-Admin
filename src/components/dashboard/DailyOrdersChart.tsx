type Point = { day: string; value: number };

export const DailyOrdersChart = ({ data }: { data: Point[] }) => {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-56 items-end gap-2">
      {data.map((d, i) => {
        const isLast = i === data.length - 1;
        return (
          <div
            key={i}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1"
          >
            <span className="text-[10px] text-muted">{d.value}</span>
            <div
              className={`w-full rounded-t ${isLast ? "bg-accent" : "bg-accent-soft"} transition-all hover:opacity-80`}
              style={{ height: `${(d.value / max) * 85}%` }}
              title={`${d.value} orders`}
            />
            <span className="text-[10px] text-muted">{d.day}</span>
          </div>
        );
      })}
    </div>
  );
};
