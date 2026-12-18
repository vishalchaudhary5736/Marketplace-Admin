import { useState } from "react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { StatCard } from "../components/ui/StatCard";
import { Card } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import { DailyOrdersChart } from "../components/dashboard/DailyOrdersChart";
import { AttentionItem } from "../components/dashboard/AttentionItem";
import { formatINR, formatINRCompact, formatNumber } from "../utils/format";
import {
  mockStats,
  mockDailyOrders,
  mockAttention,
  mockRecentOrders,
} from "../mocks/dashboard";

export const Overview = () => {
  const [range, setRange] = useState("14d");
  const s = mockStats;

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Marketplace activity across all sellers"
        actions={
          <>
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="rounded-md border border-line bg-card px-2 py-1 text-xs"
            >
              <option value="7d">Last 7 days</option>
              <option value="14d">Last 14 days</option>
              <option value="30d">Last 30 days</option>
            </select>
            <button className="rounded-md border border-line bg-card px-3 py-1 text-xs hover:bg-card-hover">
              Export
            </button>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Gross sales"
          value={formatINRCompact(s.grossSales.value)}
          delta={`${s.grossSales.delta}%`}
          trend={s.grossSales.trend}
        />
        <StatCard
          label="Orders"
          value={formatNumber(s.orders.value)}
          delta={`${s.orders.delta}%`}
          trend={s.orders.trend}
        />
        <StatCard
          label="New customers"
          value={formatNumber(s.newCustomers.value)}
          delta={`${s.newCustomers.delta}%`}
          trend={s.newCustomers.trend}
        />
        <StatCard
          label="Active sellers"
          value={formatNumber(s.activeSellers.value)}
          delta={`${s.activeSellers.newCount} new`}
          trend="up"
        />
      </div>

      {/* Chart + attention */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card
          title="Daily orders"
          action={<span className="text-[11px] text-muted">Last 14 days</span>}
          className="lg:col-span-2"
        >
          <DailyOrdersChart data={mockDailyOrders} />
        </Card>
        <Card title="Needs attention">
          <div className="flex flex-col gap-2">
            {mockAttention.map((a) => (
              <AttentionItem key={a.title} {...a} />
            ))}
          </div>
        </Card>
      </div>

      {/* Recent orders */}
      <Card
        title="Recent orders"
        action={
          <Link to="/orders" className="text-[11px] text-accent underline">
            View all orders
          </Link>
        }
        className="mt-4"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="text-left text-muted">
              <tr className="border-b border-line">
                <th className="py-2 font-normal">Order</th>
                <th className="font-normal">Customer</th>
                <th className="font-normal">Seller</th>
                <th className="font-normal">Date</th>
                <th className="text-right font-normal">Amount</th>
                <th className="pl-6 font-normal">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentOrders.map((o) => (
                <tr
                  key={o.id}
                  className="border-b border-line last:border-0 hover:bg-card-hover"
                >
                  <td className="py-2.5 font-medium">{o.id}</td>
                  <td>{o.customer}</td>
                  <td className="text-muted">{o.seller}</td>
                  <td className="text-muted">{o.date}</td>
                  <td className="text-right">{formatINR(o.amount)}</td>
                  <td className="pl-6">
                    <StatusBadge status={o.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
};
