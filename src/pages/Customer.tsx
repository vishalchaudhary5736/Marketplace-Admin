import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { Avatar } from "../components/ui/Avatar";
import { CustomerStatCard } from "../components/ui/CustomerStateCard";
import { SearchInput } from "../components/ui/SearchInput";
import { FilterSelect } from "../components/ui/FilterSelect";
import { tabData } from "../mocks/dashboard";
import { customerFilters, sortOptions } from "../constants/customerFilters";
import { useDebounce } from "../hooks/useDebounce";
import { formatINR, formatNumber } from "../utils/format";
import { useCustomersQuery } from "../services/dashboardApi";
import { formatDate, getS3Url } from "../utils/commonFunction";

export const CustomerPage = () => {
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageLimit] = useState<number>(10);

  const [params, setParams] = useSearchParams();

  const getParam = (key: string, fallback = "") => params.get(key) ?? fallback;

  const setParam = (key: string, value: string) => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);

      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }

      next.delete("page");

      return next;
    });

    setPageNo(1);
  };

  const activeTab = getParam("tab", "ACTIVE");

  // Search
  const [search, setSearch] = useState(getParam("q"));
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    if (debouncedSearch === (params.get("q") ?? "")) {
      return;
    }

    setParams((prev) => {
      const next = new URLSearchParams(prev);

      if (debouncedSearch) {
        next.set("q", debouncedSearch);
      } else {
        next.delete("q");
      }

      next.delete("page");

      return next;
    });

    setPageNo(1);
  }, [debouncedSearch, params, setParams]);

  // Customer API
  const {
    data: customerData,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useCustomersQuery({
    pageNo,
    pageLimit,
  });

  // Customer data
  const customers = (customerData?.data?.customerList ?? []).filter(
    (customer): customer is NonNullable<typeof customer> => customer != null,
  );

  const customerCount = Number(customerData?.data?.customerCount ?? 0);

  const analytics = customerData?.data?.analytics;

  // Account analytics
  const totalCustomer = Number(analytics?.totalCustomer ?? 0);

  const activeCustomer = Number(analytics?.activeCustomer ?? 0);

  const deactivatedCustomer = Number(analytics?.deactivatedCustomer ?? 0);

  const blockedCustomer = Number(analytics?.blockedCustomer ?? 0);

  // Pagination
  const totalPages = Math.ceil(customerCount / pageLimit);

  const startIndex = customerCount === 0 ? 0 : (pageNo - 1) * pageLimit + 1;

  const endIndex = Math.min(pageNo * pageLimit, customerCount);

  // Customer selection
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const allSelected =
    customers.length > 0 &&
    customers.every((customer) => selectedIds.has(customer.id));

  const someSelected =
    customers.some((customer) => selectedIds.has(customer.id)) && !allSelected;

  const toggleAll = () => {
    setSelectedIds(
      allSelected
        ? new Set<string>()
        : new Set(customers.map((customer) => customer.id)),
    );
  };

  const toggleOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  };

  useEffect(() => {
    setSelectedIds(new Set());
  }, [pageNo, pageLimit, activeTab, debouncedSearch]);

  // Dynamic tab counts
  const tabCounts: Record<string, number> = {
    ALL: totalCustomer,
    ACTIVE: activeCustomer,
    INACTIVE: deactivatedCustomer,
    DEACTIVATED: deactivatedCustomer,
    BLOCKED: blockedCustomer,
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Page header */}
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

      {/* Customer analytics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <CustomerStatCard
          label="Total customers"
          value={formatNumber(totalCustomer)}
          note="All registered customers"
        />

        <CustomerStatCard
          label="Active customers"
          value={formatNumber(activeCustomer)}
          note="Currently active accounts"
        />

        <CustomerStatCard
          label="Deactivated customers"
          value={formatNumber(deactivatedCustomer)}
          note="Deactivated accounts"
        />

        <CustomerStatCard
          label="Blocked customers"
          value={formatNumber(blockedCustomer)}
          note="Restricted accounts"
        />
      </div>

      {/* Customer status tabs */}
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

            {tabCounts[item.key] !== undefined && (
              <span className="font-normal text-[#A3ABB6]">
                {formatNumber(tabCounts[item.key])}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Search and filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Name, email, phone or order ID"
        />

        {customerFilters.map((filter) => (
          <FilterSelect
            key={filter.key}
            label={filter.label}
            value={getParam(filter.key)}
            options={[...filter.options]}
            onChange={(value) => setParam(filter.key, value)}
          />
        ))}

        <FilterSelect
          label="Sort"
          value={getParam("sort", "newest")}
          options={sortOptions}
          onChange={(value) =>
            setParam("sort", value === "newest" ? "" : value)
          }
          className="ml-auto"
        />
      </div>

      {/* Loading and error states */}
      {isLoading ? (
        <div className="flex min-h-40 items-center justify-center">
          <p className="text-muted">Loading customer data...</p>
        </div>
      ) : isError ? (
        <div className="flex min-h-40 flex-col items-center justify-center gap-3">
          <p className="text-danger">
            Failed to fetch customers. Please try again.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="cursor-pointer rounded-lg border border-line px-4 py-2 text-sm"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full text-left text-[13px]">
            {/* Table header */}
            <thead className="border-b border-line text-[12px] text-[#A3ABB6]">
              <tr>
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select all customers"
                    className="cursor-pointer align-middle accent-accent"
                    checked={allSelected}
                    disabled={customers.length === 0}
                    ref={(element) => {
                      if (element) {
                        element.indeterminate = someSelected;
                      }
                    }}
                    onChange={toggleAll}
                  />
                </th>

                <th className="px-3 py-3 font-medium">Customer</th>

                <th className="px-3 py-3 font-medium">Country code</th>

                <th className="px-3 py-3 font-medium">Phone</th>

                <th className="px-3 py-3 text-right font-medium">Orders</th>

                <th className="px-3 py-3 text-right font-medium">
                  Total spent
                </th>

                <th className="px-3 py-3 font-medium">Last order</th>

                <th className="px-3 py-3 font-medium">Online status</th>

                <th className="px-3 py-3 font-medium">Joined</th>

                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>

            {/* Table body */}
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-muted">
                    No customers found.
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className={`whitespace-nowrap border-b border-line last:border-0 hover:bg-card-hover ${
                      selectedIds.has(customer.id) ? "bg-card-hover" : ""
                    }`}
                  >
                    {/* Selection */}
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        aria-label={`Select customer ${customer.email}`}
                        className="cursor-pointer align-middle accent-accent"
                        checked={selectedIds.has(customer.id)}
                        onChange={() => toggleOne(customer.id)}
                      />
                    </td>

                    {/* Customer details */}
                    <td className="px-3 py-3 text-muted">
                      <div className="flex items-center gap-3">
                        <Avatar
                          firstName={customer.firstName ?? ""}
                          lastName={customer.lastName ?? ""}
                          imageUrl={getS3Url(customer.avatarUrl) ?? ""}
                        />

                        <div className="flex flex-col">
                          <h1 className="text-[16px] font-medium text-[#C3D4FA]">
                            {[customer.firstName, customer.lastName]
                              .filter(Boolean)
                              .join(" ") || "Unnamed customer"}
                          </h1>

                          <p>{customer.email ?? "—"}</p>
                        </div>
                      </div>
                    </td>

                    {/* Country code */}
                    <td className="px-3 py-3 text-muted">
                      {customer.countryCode ?? "—"}
                    </td>

                    {/* Phone */}
                    <td className="px-3 py-3 font-medium">
                      {customer.mobileNumber ?? "—"}
                    </td>

                    {/* Orders */}
                    <td className="px-3 py-3 text-right tabular-nums">
                      {customer.totalOrders ?? "—"}
                    </td>

                    {/* Total spent */}
                    <td className="px-3 py-3 text-right tabular-nums">
                      {customer.totalSpent != null
                        ? formatINR(Number(customer.totalSpent))
                        : "—"}
                    </td>

                    {/* Last order */}
                    <td className="px-3 py-3 text-muted">
                      {customer.lastOrder ?? "—"}
                    </td>

                    {/* Online status */}
                    <td className="px-3 py-3 text-muted">
                      {customer.isOnline == null ? (
                        <span>—</span>
                      ) : customer.isOnline ? (
                        <span className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium text-success">
                          <span className="h-1.5 w-1.5 rounded-full bg-success/65" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] font-medium text-danger">
                          <span className="h-1.5 w-1.5 rounded-full bg-danger/65" />
                          Offline
                        </span>
                      )}
                    </td>

                    {/* Joined date */}
                    <td className="px-3 py-3 text-muted">
                      {formatDate(customer.createdAt) ?? "—"}
                    </td>

                    {/* Account status */}
                    <td className="px-3 py-3">
                      <span
                        className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                          customer.status?.toUpperCase() === "ACTIVE"
                            ? "bg-success/15 text-success"
                            : customer.status?.toUpperCase() === "BLOCKED"
                              ? "bg-danger/15 text-danger"
                              : "bg-[#A3ABB6]/15 text-[#A3ABB6]"
                        }`}
                      >
                        {customer.status ?? "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

            {/* Pagination */}
            <tfoot className="border-t border-t-[#22262C] text-[13px] text-[#A3ABB6]">
              <tr>
                <td colSpan={10} className="px-4.5 py-3">
                  <div className="flex items-center justify-between">
                    <span>
                      Showing {startIndex}–{endIndex} of{" "}
                      {formatNumber(customerCount)}
                    </span>

                    <div className="flex items-center gap-2">
                      {isFetching && (
                        <span className="text-xs text-muted">Loading...</span>
                      )}

                      <button
                        type="button"
                        disabled={pageNo <= 1 || isFetching}
                        onClick={() =>
                          setPageNo((prev) => Math.max(1, prev - 1))
                        }
                        className="h-7.5 cursor-pointer rounded-lg border border-[#2A2F36] px-3 text-[13px] hover:text-[#eceff4] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Previous
                      </button>

                      <span className="px-2 text-xs">
                        {totalPages === 0 ? 0 : pageNo} / {totalPages}
                      </span>

                      <button
                        type="button"
                        disabled={pageNo >= totalPages || isFetching}
                        onClick={() => setPageNo((prev) => prev + 1)}
                        className="h-7.5 cursor-pointer rounded-lg border border-[#2A2F36] px-3 text-[13px] hover:text-[#eceff4] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
};
