import { Link, useParams } from "react-router-dom";
import { CustomCard } from "../components/ui/CustomCard";
import {
  BadgeCheck,
  ChartNoAxesColumn,
  ShieldOff,
  IndianRupee,
  type LucideIcon,
  Monitor,
  Dot,
  Globe,
  Calendar,
  Clock,
  LogOut,
  Smartphone,
  Tablet,
  PhoneIncoming,
} from "lucide-react";
import { Card } from "../components/ui/Card";
import {
  useCustomerDetailsQuery,
  useCustomerSignOutMutation,
  useRevokeCustomerSessionMutation,
  useUpdateStatusMutation,
} from "../services/dashboardApi";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  capitalizeFirstLetter,
  extractMonthYear,
  formatDate,
  formatDateTime,
  formatDuration,
  formatLastSeen,
  getFormattedYear,
  getLocalTime,
  getS3Url,
} from "../utils/commonFunction";
import type { UserAddress } from "../types/auth";
import toast from "react-hot-toast";
import {
  CallStatus,
  CallStatusLable,
  type UserSessionType,
} from "../types/dashboard";
import { useRef, useState } from "react";
import { ModalBox } from "../components/ModalBox";
import { TestCall, type TestCallRef } from "./TestCall";
import { agoraService } from "../services/agora.service";

type CustomerAnalyticsKeyType =
  | "totalSpent"
  | "totalOrders"
  | "averageOrderValue"
  | "totalRefunds"
  | "lastOrder"
  | "walletBalance";

interface CustomerAnalyticsType {
  key: CustomerAnalyticsKeyType;
  title: string;
  subTitle: string;
  amount: boolean;
  value: string;
}

const customerAnalyticsData: CustomerAnalyticsType[] = [
  {
    key: "totalSpent",
    title: "Total spent",
    value: "484384",
    subTitle: "Across 14 orders",
    amount: true,
  },
  {
    key: "totalOrders",
    title: "Orders",
    value: "23",
    subTitle: "13 delivered 1 open",
    amount: false,
  },
  {
    key: "averageOrderValue",
    title: "Average order",
    value: "34",
    subTitle: "Store average 3434",
    amount: true,
  },
  {
    key: "totalRefunds",
    title: "Returns",
    value: "323",
    subTitle: "Refunded 843848",
    amount: false,
  },
  {
    key: "lastOrder",
    title: "Last order",
    subTitle: "#ORD-183484",
    amount: false,
    value: "Today",
  },
];

const customerOrders = [
  {
    id: "ORD-1233",
    placed: "23-12-2026",
    items: "Wireless over-ear headphones",
    seller: "Sonic Hub",
    payment: "Card",
    amount: 38484,
    status: "Delivered",
  },
  {
    id: "ORD-1234",
    placed: "20-12-2026",
    items: "Apple AirPods Pro",
    seller: "Tech World",
    payment: "UPI",
    amount: 24999,
    status: "Shipped",
  },
  {
    id: "ORD-1235",
    placed: "18-12-2026",
    items: "Mechanical gaming keyboard",
    seller: "Gaming Zone",
    payment: "Card",
    amount: 5499,
    status: "Processing",
  },
  {
    id: "ORD-1236",
    placed: "15-12-2026",
    items: "Samsung Galaxy Watch",
    seller: "Digital Store",
    payment: "Wallet",
    amount: 18999,
    status: "Cancelled",
  },
  {
    id: "ORD-1237",
    placed: "10-12-2026",
    items: "Logitech wireless mouse",
    seller: "Tech Hub",
    payment: "COD",
    amount: 2499,
    status: "Refunded",
  },
];

const CustomerAnalyticsIcon: Partial<
  Record<CustomerAnalyticsKeyType, LucideIcon>
> = {
  totalSpent: IndianRupee,
  averageOrderValue: IndianRupee,
};

export function CustomerDetailPage() {
  const callRef = useRef<TestCallRef>(null);

  const { id } = useParams<{ id: string }>();
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageLimit, setPageLimit] = useState<number>(3);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const {
    data: customerDetails,
    isLoading,
    isError,
  } = useCustomerDetailsQuery(id ? { id, pageNo, pageLimit } : skipToken);

  const [customerSignOut, { isLoading: isSignoutLoading }] =
    useCustomerSignOutMutation();

  const [updateStatus, { isLoading: IsUpdateStatusLoading }] =
    useUpdateStatusMutation();

  const [revokeCustomerSession, { isLoading: isRevokeLoading }] =
    useRevokeCustomerSessionMutation();

  const handleCloseModel = async () => {
    await callRef.current?.disconnect();
    await callRef.current?.updateStatus();
    await agoraService.leaveCall();
    setIsOpen(false);
  };

  if (!id) {
    return <div>Invalid customer id.</div>;
  }

  if (isLoading) {
    return <div>Loading customer details...</div>;
  }

  if (isError) {
    return <div>Failed to load customer details</div>;
  }

  async function onSignoutHandler() {
    try {
      if (!id) return console.error("Customer Id is required");
      const response = await customerSignOut({ id }).unwrap();
      toast.success(response.message);
    } catch (error: any) {
      console.log("Login Error=>", error);
      toast.error(
        error?.data?.message ?? error?.message ?? "Something went wrong",
      );
    }
  }

  async function handleRevokeSession(sessionId: string) {
    try {
      if (!id) return console.error("Customer Id is required");
      if (!sessionId) return console.error("Session Id is required");
      const response = await revokeCustomerSession({
        userId: id,
        sessionId: sessionId,
      }).unwrap();
      toast.success(response.message);
    } catch (error: any) {
      console.log("Login Error=>", error);
      toast.error(
        error?.data?.message ?? error?.message ?? "Something went wrong",
      );
    }
  }

  async function handleUpdateStatus(data: { userId: string; status: string }) {
    try {
      console.log("status:", data.userId);
      console.log("status:", data.status);
      const response = await updateStatus(data).unwrap();
      toast.success(response.message);
    } catch (error: any) {
      console.log("Login Error=>", error);
      toast.error(
        error?.data?.message ?? error?.message ?? "Something went wrong",
      );
    }
  }

  const customer = customerDetails?.data.customer;
  const name = customer?.lastName
    ? `${customer.firstName} ${customer.lastName}`
    : customer?.firstName;
  const addresses = customerDetails?.data.addresses;
  const activeSessions = customerDetails?.data.activeSession;
  const callHistory = customerDetails?.data.callHistory;
  return (
    <>
      {" "}
      <div className="flex flex-col space-y-6">
        <nav className="text-[14px] text-[#A3ABB6] flex gap-2">
          <Link to="/customers">Customers</Link>
          <span>/</span>
          <span className="text-white">{name}</span>
        </nav>
        <div className="flex items-center gap-4 border p-6 border-[#2A2F36] rounded-xl">
          {/* Avatar */}

          {customer?.avatarUrl ? (
            <div
              onClick={() => {}}
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-xl font-semibold overflow-hidden"
            >
              <img src={getS3Url(customer.avatarUrl)} />
            </div>
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-blue-950 text-xl font-semibold text-blue-200">
              RS
            </div>
          )}

          {/* Customer information */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold">{name}</h2>

              {customer?.status === "ACTIVE" ? (
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-500 font-semibold">
                  Active
                </span>
              ) : customer?.status === "BLOCKED" ? (
                <span className="rounded-full bg-red-500/10 px-3 py-1 text-sm text-red-500 font-semibold">
                  Blocked
                </span>
              ) : (
                <span className="rounded-full bg-green-500/10 px-3 py-1 text-sm text-green-500 font-semibold">
                  Active
                </span>
              )}

              <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400 font-semibold">
                Customer
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                {" "}
                {customer?.isEmailVerified ? (
                  <BadgeCheck className="text-green-500 h-4" />
                ) : (
                  <ShieldOff className="text-[#FCA5A5] h-4" />
                )}
                <span
                  className={`${customer?.isEmailVerified ? "text-green-500" : "text-danger"}`}
                >
                  {customer?.isEmailVerified ? "Verified" : "Unverified"}
                </span>
                <span>{customer?.email}</span>
              </div>

              {customer?.countryCode && <span>· +91 9876543210</span>}
              {customer?.createdAt && (
                <span>
                  · Customer since {extractMonthYear(customer?.createdAt)}
                </span>
              )}
              {customer?.lastOnline && (
                <span>· {formatLastSeen(customer?.lastOnline)}</span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex shrink-0 items-center gap-2">
            <button className="rounded-lg border px-4 py-2 border-[#2A2F36]">
              Message
            </button>

            <button
              className="cursor-pointer rounded-lg border px-4 py-2 border-[#2A2F36]"
              onClick={() => setIsOpen(true)}
            >
              Call
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          {customerAnalyticsData.map((item: CustomerAnalyticsType) => {
            const Icon = CustomerAnalyticsIcon[item.key] ?? ChartNoAxesColumn;
            return (
              <CustomCard
                key={item.key}
                title={item.title}
                subTitle={item.subTitle}
                className="flex flex-1 flex-col gap-2 min-w-0 bg-[#181B20]"
              >
                {item.amount ? (
                  <span className="text-2xl inline-flex items-center gap-1">
                    <Icon />
                    {item.value}
                  </span>
                ) : (
                  <p className="text-2xl">{item.value}</p>
                )}
              </CustomCard>
            );
          })}
        </div>

        <div className="flex w-full gap-4">
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            <Card
              title="Recent Orders"
              action={
                <Link to="#" className="text-[#C3D4FA] text-[14px]">
                  See all in Orders
                </Link>
              }
              className="text-2xl"
            >
              <table className="w-full table-fixed text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-gray-400 [&>th]:py-4 [&>th]:px-2 bg-[rgb(23,23,26)]">
                    <th>Order</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Seller</th>
                    <th>Payment</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {customerOrders.map((item) => (
                    <tr
                      key={item.id}
                      className="[&>td]:py-4 [&>td]:px-2 border-b border-line cursor-pointer hover:bg-[#191b22]"
                    >
                      <td>
                        <Link
                          to="#"
                          className="text-[#C3D4FA] hover:text-[#7ea5fa]"
                        >
                          #{item.id}
                        </Link>
                      </td>
                      <td className="text-[#A3ABB6]">{item.placed}</td>
                      <td className="truncate">{item.items}</td>
                      <td>{item.seller}</td>
                      <td>{item.payment}</td>
                      <td>
                        <span className="inline-flex">
                          <IndianRupee className="w-4 h-4" />
                          {item.amount}
                        </span>
                      </td>
                      <td className="py-2 px-4 rounded-lg">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot></tfoot>
              </table>
            </Card>
            <Card
              title="Recent call history"
              action={
                <Link to="#" className="text-[#C3D4FA] text-[14px]">
                  See all call history
                </Link>
              }
              className="text-2xl"
            >
              <div className="py-2 flex flex-col gap-4">
                {callHistory && callHistory.length > 0 ? (
                  callHistory.map((item) => (
                    <div className="flex gap-3 items-center border-b border-line py-2">
                      <div
                        className={`p-2 items-center  rounded-lg ${item.participants[0].status === CallStatus.ENDED ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}
                      >
                        <PhoneIncoming />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-medium text-[#E5E7EB] text-[18px]">
                          {item.caller.lastName
                            ? `${item.caller.firstName} ${item.caller.lastName}`
                            : item.caller.firstName}
                        </h3>
                        <p className="text-sm text-[#A3ABB6]">
                          {id !== item.participants[0].id
                            ? "Incoming call"
                            : "Outgoing call"}
                        </p>
                        <p className="mt-1 text-xs text-[#858B94]">
                          {formatDateTime(item.createdAt)}
                        </p>
                      </div>
                      <div
                        className={`flex flex-col items-center ${item.participants[0].status === CallStatus.ENDED ? " text-green-400" : " text-red-400"}`}
                      >
                        <p className="text-sm">
                          {CallStatusLable[item.participants[0].status]}
                        </p>
                        {item.participants[0].status === CallStatus.ENDED && (
                          <p className="text-sm">
                            {formatDuration(item.participants[0].duration)}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center">No Record</p>
                )}
              </div>
            </Card>
            <Card title="Active sessions" className="text-2xl">
              <div className="flex flex-col gap-6">
                {activeSessions && activeSessions.length > 0 ? (
                  activeSessions.map((item: UserSessionType) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 rounded-xl border border-line p-4 transition-colors hover:bg-white/2"
                    >
                      {/* Header */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-blue-500/10 text-blue-400">
                            {item.deviceType === "mobile" ? (
                              <Smartphone className="h-5 w-5" />
                            ) : item.deviceType === "tablet" ? (
                              <Tablet className="h-5 w-5" />
                            ) : (
                              <Monitor className="h-5 w-5" />
                            )}
                          </div>

                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold">
                              {item.platform || "Unknown browser"} on{" "}
                              {item.os || "Unknown OS"}
                            </h3>

                            <p className="mt-1 text-xs capitalize text-[#A3ABB6]">
                              {item.deviceType || "Desktop"}
                              {item.platformVersion && (
                                <> · Version {item.platformVersion}</>
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Status */}
                        <div
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                            item.status === "ACTIVE"
                              ? "bg-green-500/10 text-green-400"
                              : "bg-gray-500/10 text-gray-400"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              item.status === "ACTIVE"
                                ? "bg-green-400"
                                : "bg-gray-400"
                            }`}
                          />

                          {item.status === "ACTIVE" ? "Active" : "Inactive"}
                        </div>
                      </div>

                      {/* Session information */}
                      <div className="grid grid-cols-1 gap-4 rounded-lg bg-white/2.5 p-3 sm:grid-cols-2">
                        <div className="flex items-start gap-2.5">
                          <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#A3ABB6]" />

                          <div className="space-y-1">
                            <p className="text-xs text-[#A3ABB6]">Language</p>

                            <p className="text-sm font-medium">
                              {item.language}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A3ABB6]" />

                          <div className="space-y-1">
                            <p className="text-xs text-[#A3ABB6]">
                              Signed in at
                            </p>

                            <p className="text-sm font-medium">
                              {formatDate(item.createdAt)}
                              <span className="mx-1.5 text-[#A3ABB6]">·</span>
                              {getLocalTime(item.createdAt, true)}
                            </p>
                          </div>
                        </div>

                        {item.status !== "ACTIVE" && item.inactiveAt && (
                          <div className="flex items-start gap-2.5">
                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A3ABB6]" />

                            <div className="space-y-1">
                              <p className="text-xs text-[#A3ABB6]">
                                Signed out at
                              </p>

                              <p className="text-sm font-medium">
                                {formatDate(item.inactiveAt)}
                                {" · "}
                                {getLocalTime(item.inactiveAt, true)}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                        <div className="min-w-0 space-y-1">
                          <p className="text-xs text-[#A3ABB6]">Session ID</p>

                          <div className="flex items-center gap-2">
                            <p className="break-all font-mono text-xs text-[#A3ABB6]">
                              {item.sessionId}
                            </p>
                          </div>
                        </div>

                        {item.status === "ACTIVE" && (
                          <button
                            type="button"
                            onClick={() => handleRevokeSession(item.sessionId)}
                            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-red-500/15 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-400 transition-colors hover:border-red-500/30 hover:bg-red-500/20"
                          >
                            <LogOut className="h-3.5 w-3.5" />
                            Revoke session
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="w-full text-center text-lg">
                    No active session
                  </p>
                )}
              </div>
            </Card>
            <div className="py-8 px-6 border border-line rounded-lg bg-card">
              <h1 className="text-2xl font-semibold">Activity</h1>
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 items-center">
                    <span className="w-3 h-3 rounded-full bg-amber-300" />
                    <span>Messaged support about #ORD-10482</span>
                  </div>
                  <span className="text-[#A3ABB6]">Today, 10:31</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 items-center">
                    <span className="w-3 h-3 rounded-full bg-accent" />
                    <span>Return requested for #ORD-10482 (damaged item)</span>
                  </div>
                  <span className="text-[#A3ABB6]">Today, 10:31</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 items-center">
                    <span className="w-3 h-3 rounded-full bg-amber-900" />
                    <span>Signed in from Chrome</span>
                  </div>
                  <span className="text-[#A3ABB6]">Today, 10:31</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2 items-center">
                    <span className="w-3 h-3 rounded-full bg-accent-soft" />
                    <span>Added a new address (Office)</span>
                  </div>
                  <span className="text-[#A3ABB6]">Today, 10:31</span>
                </div>
              </div>
            </div>
          </div>
          <div className="w-1/3 flex flex-col gap-4">
            <div className="py-6 px-4 border border-line rounded-lg bg-card">
              <div className="flex flex-col gap-4">
                <h1 className="text-2xl font-semibold">Contact & account</h1>
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="min-w-4 text-[#A3ABB6]">Email</span>
                    <span>{customer?.email}</span>
                  </div>
                  {customer?.countryCode && (
                    <div className="flex justify-between">
                      <span className="min-w-4 text-[#A3ABB6]">Phone</span>
                      <span>
                        {customer.countryCode} {customer.mobileNumber}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="min-w-4 text-[#A3ABB6]">
                      Signed up with
                    </span>
                    {customer?.accountType === "GOOGLE" ? (
                      <span>Google</span>
                    ) : (
                      <span>Email & password</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="min-w-4 text-[#A3ABB6]">
                      Last sign-ins
                    </span>
                    <span>Today, 10:28 Chrome on Android</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="min-w-4 text-[#A3ABB6]">Gender</span>
                    {customer?.gender ? (
                      <span>{customer?.gender}</span>
                    ) : (
                      <span>-</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="min-w-4 text-[#A3ABB6]">
                      Date of birth
                    </span>
                    {customer?.dob ? (
                      <span>{getFormattedYear(customer.dob)}</span>
                    ) : (
                      <span>-</span>
                    )}
                  </div>

                  <div className="flex justify-between">
                    <span className="min-w-4 text-[#A3ABB6]">
                      Online status
                    </span>
                    <span
                      className={`rounded-2xl inline-flex items-center justify-center text-sm px-2 py-1 ${customer?.isOnline ? "bg-success" : "bg-red-500/10 text-red-500"}`}
                    >
                      <Dot />
                      {customer?.isOnline ? "Online" : "Offline"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Address */}
            <Card
              title="Addresses"
              action={
                <span className="text-sm">
                  {addresses && addresses.length > 0
                    ? `${addresses.length} saved`
                    : ""}
                </span>
              }
              className="text-2xl"
            >
              <div className=" flex flex-col gap-3 text-sm">
                {addresses && addresses?.length > 0 ? (
                  addresses.map((item: UserAddress) => (
                    <div
                      key={item.id}
                      className={`border border-line rounded-lg  py-2 px-4 flex flex-col gap-2 ${item.isDefault ? "bg-blue-950" : ""}`}
                    >
                      <p className="flex justify-between items-center text-sm font-semibold">
                        <span className="text-lg">
                          {capitalizeFirstLetter(item.addressType)}
                        </span>
                        {item.isDefault && (
                          <span className="text-accent">DEFAULT</span>
                        )}
                      </p>
                      <div>
                        <p>{item.name}</p>
                        {item.addressLine1 && <p>{item.addressLine1}</p>}
                        {item.addressLine2 && <p>{item.addressLine2}</p>}
                      </div>
                      <p className="font-semibold">
                        {item.city} {item.state} {item.country}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-center">No Record</p>
                )}
              </div>
            </Card>

            {/* Account Actions */}
            <Card
              title="Account actions"
              className="bg-[#1C1415]! text-[#FCA5A5]!"
            >
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSignoutHandler()}
                  className="py-2 px-2 rounded-lg  text-center border border-[#2A2F36] text-white cursor-pointer hover:text-gray-400"
                >
                  Sign out of all devices
                </button>
                {customer?.status === "ACTIVE" ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateStatus({ userId: id, status: "BLOCKED" })
                    }
                    className="py-2 px-2 rounded-lg text-center border border-[#2A2F36] cursor-pointer"
                  >
                    Block customer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateStatus({ userId: id, status: "ACTIVE" })
                    }
                    className="py-2 px-2 rounded-lg text-center border border-[#2A2F36] cursor-pointer"
                  >
                    Activate customer
                  </button>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
      {customer && (
        <ModalBox
          title={"Voice call testing"}
          isOpen={isOpen}
          onClose={handleCloseModel}
          className="border border-line bg-[#181B20]"
        >
          <TestCall user={customer} ref={callRef} />
        </ModalBox>
      )}
    </>
  );
}
