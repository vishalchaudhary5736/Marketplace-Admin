export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled";

const styles: Record<OrderStatus, string> = {
  processing: "bg-warning/15 text-warning",
  shipped: "bg-accent/15 text-accent",
  delivered: "bg-success/15 text-success",
  cancelled: "bg-danger/15 text-danger",
};

export const StatusBadge = ({ status }: { status: OrderStatus }) => (
  <span
    className={`rounded px-2 py-0.5 text-[11px] font-medium capitalize ${styles[status]}`}
  >
    {status}
  </span>
);
