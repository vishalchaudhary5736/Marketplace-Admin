import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { Avatar } from "../components/ui/Avatar";
import { CustomerStatCard } from "../components/ui/CustomerStateCard";
import { SearchInput } from "../components/ui/SearchInput";
import { FilterSelect } from "../components/ui/FilterSelect";
import { customerMockStats, mockCustomers, tabData } from "../mocks/dashboard";
import { customerFilters, sortOptions } from "../constants/customerFilters";
import { useDebounce } from "../hooks/useDebounce";
import { formatINR, formatNumber } from "../utils/format";

export const CustomerPage = () => {
  const [params, setParams] = useSearchParams();

  const getParam = (key: string, fallback = "") => params.get(key) ?? fallback;

  const setParam = (key: string, value: string) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key); // keep the URL clean for "any"
      next.delete("page"); // reset pagination when a filter changes
      return next;
    });
  };

  const activeTab = getParam("tab", "ACTIVE");

  // row selection
  const customers = mockCustomers;
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const allSelected =
    customers.length > 0 && selectedIds.size === customers.length;
  const someSelected = selectedIds.size > 0 && !allSelected;

  const toggleAll = () => {
    setSelectedIds(
      allSelected ? new Set() : new Set(customers.map((c) => c.id)),
    );
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // search text updates instantly, URL updates after the user stops typing
  const [search, setSearch] = useState(getParam("q"));
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    if (debouncedSearch === (params.get("q") ?? "")) return;
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (debouncedSearch) next.set("q", debouncedSearch);
      else next.delete("q");
      next.delete("page");
      return next;
    });
  }, [debouncedSearch, params, setParams]);

  const s = customerMockStats;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Customers"
        subtitle="Everyone who has an account on the marketplace. Open a customer to see orders, returns and notes"
        actions={
          <button
            type="button"
            className="h-10 cursor-pointer rounded-lg border border-[#2A2F36] bg-[#181B20] px-4 text-[14px] text-[#E7EAEE] hover:bg-card-hover"
          >
            Export CSV
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CustomerStatCard
          label="Total customers"
          value={s.totalCustomers.value}
          trend={s.totalCustomers.trend}
          note={s.totalCustomers.note}
        />
        <CustomerStatCard
          label="Active customers"
          value={s.activeCustomer.value}
          note={s.activeCustomer.note}
        />
        <CustomerStatCard
          label="Deactived customers"
          value={s.deactivatedCustor.value}
          note={s.deactivatedCustor.note}
        />
        <CustomerStatCard
          label="Blocked customers"
          value={s.blocked.value}
          note={s.blocked.note}
        />
      </div>

      <div className="flex justify-start gap-6 border-b border-b-[#2A2F36] text-[14px]">
        {tabData.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setParam("tab", item.key)}
            className={`-mb-px flex cursor-pointer gap-1.5 border-b-2 pb-3 font-semibold ${
              activeTab === item.key
                ? "border-[#9DB8F5] text-white"
                : "border-transparent text-muted hover:text-fg"
            }`}
          >
            {item.label}
            {!!item.value && (
              <span className="font-normal text-[#A3ABB6]">
                {formatNumber(item.value)}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Name, email, phone or order ID"
        />

        {customerFilters.map((f) => (
          <FilterSelect
            key={f.key}
            label={f.label}
            value={getParam(f.key)}
            options={[...f.options]}
            onChange={(v) => setParam(f.key, v)}
          />
        ))}

        <FilterSelect
          label="Sort"
          value={getParam("sort", "newest")}
          options={sortOptions}
          onChange={(v) => setParam("sort", v === "newest" ? "" : v)}
          className="ml-auto" // pushes Sort to the right edge
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-line bg-card">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b border-line text-[12px] text-[#A3ABB6]">
            <tr>
              <th className="w-10 px-4 py-3">
                <input
                  type="checkbox"
                  aria-label="Select all customers"
                  className="cursor-pointer align-middle accent-accent"
                  checked={allSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = someSelected;
                  }}
                  onChange={toggleAll}
                />
              </th>
              <th className="px-3 py-3 font-medium">Customer</th>
              <th className="px-3 py-3 font-medium">Country code</th>
              <th className="px-3 py-3 font-medium">Phone</th>
              <th className="px-3 py-3 text-right font-medium">Orders</th>
              <th className="px-3 py-3 text-right font-medium">Total spent</th>
              <th className="px-3 py-3 font-medium">Last order</th>
              <th className="px-3 py-3 font-medium">Online status</th>
              <th className="px-3 py-3 font-medium">Joined</th>
              <th className="px-3 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr
                key={c.id}
                className={`whitespace-nowrap border-b border-line last:border-0 hover:bg-card-hover ${
                  selectedIds.has(c.id) ? "bg-card-hover" : ""
                }`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label={`Select customer ${c.phone}`}
                    className="cursor-pointer align-middle accent-accent"
                    checked={selectedIds.has(c.id)}
                    onChange={() => toggleOne(c.id)}
                  />
                </td>
                <td className="px-3 py-3 text-muted">
                  <div className="flex items-center gap-3">
                    <Avatar
                      firstName={c.firstName}
                      lastName={c.lastName}
                      imageUrl={c.imageUrl}
                    />
                    <div className="flex flex-col">
                      <h1 className="text-[#C3D4FA] font-medium text-[16px]">
                        {c.lastName
                          ? `${c.firstName} ${c.lastName}`
                          : `${c.firstName}`}
                      </h1>
                      <p>{c.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-muted">{c.countryCode}</td>
                <td className="px-3 py-3 font-medium">{c.phone}</td>
                <td className="px-3 py-3 text-right tabular-nums">
                  {c.orders}
                </td>
                <td className="px-3 py-3 text-right tabular-nums">
                  {formatINR(c.totalSpent)}
                </td>
                <td className="px-3 py-3 text-muted">{c.lastOrder}</td>
                <td className="px-3 py-3 text-muted">
                  {c.isOnline ? (
                    <span className="inline-flex items-center gap-1.5 rounded  px-2 py-0.5 text-[11px] font-medium text-success">
                      <span className="h-1.5 w-1.5 rounded-full bg-success/65"></span>
                      online
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded  px-2 py-0.5 text-[11px] font-medium text-danger">
                      <span className="h-1.5 w-1.5 rounded-full bg-danger/65"></span>
                      offline
                    </span>
                  )}
                </td>
                <td className="px-3 py-3 text-muted">{c.joined}</td>
                <td className="px-3 py-3">
                  <span
                    className={`rounded  px-2 py-0.5 text-[11px] font-medium ${c.status === "Active" ? "bg-success/15 text-success" : "bg-danger/15 text-danger"}`}
                  >
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t border-t-[#22262C] text-[13px] text-[#A3ABB6]">
            <tr>
              <td colSpan={9} className="px-4.5 py-3">
                <div className="flex items-center justify-between">
                  <span>Showing 1–12 of 12,44</span>
                  <span className="flex gap-2 cursor-pointer">
                    <button
                      type="button"
                      className="rounded-lg px-3 h-7.5 text-[13px] text-[#A3ABB6] hover:text-[#eceff4] text-center border border-[#2A2F36]"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      className="cursor-pointer rounded-lg  px-3 h-7.5 text-[13px] text-[#A3ABB6] hover:text-[#eceff4] hover:text-[] text-center border border-[#2A2F36]"
                    >
                      Next
                    </button>
                  </span>{" "}
                  {/* e.g. pagination buttons */}
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
