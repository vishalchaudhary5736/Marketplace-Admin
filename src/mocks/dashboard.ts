import type { OrderStatus } from "../components/ui/StatusBadge";
import type { tab } from "../types/auth";

export const mockStats = {
  grossSales: { value: 1840000, delta: 12.4, trend: "up" as const },
  orders: { value: 3218, delta: 8.1, trend: "up" as const },
  newCustomers: { value: 642, delta: 2.1, trend: "down" as const },
  activeSellers: { value: 184, newCount: 6 },
};

export const tabData: tab = [
  { key: "ACTIVE", label: "Active", value: 1334210 },
  { key: "DEACTIVED", label: "Deactived", value: 34532450 },
  { key: "SUSPEND", label: "Suspended", value: 0 },
  { key: "BLOCKED", label: "Blocked", value: 0 },
];

export const customerMockStats = {
  totalCustomers: {
    value: 12800,
    delta: 12.3,
    note: "642 joined this month",
    trend: "up" as const,
  },
  activeCustomer: {
    value: 123,
    delta: 14.3,
    note: "25% of all customers",
  },
  deactivatedCustor: {
    value: 12800,
    delta: 12.3,
    note: "Across customers with an order",
  },
  blocked: {
    value: 12800,
    delta: 12.3,
    note: "3 this month",
  },
};

export const mockDailyOrders = [
  { day: "M", value: 192 },
  { day: "T", value: 205 },
  { day: "W", value: 198 },
  { day: "T", value: 240 },
  { day: "F", value: 226 },
  { day: "S", value: 261 },
  { day: "S", value: 280 },
  { day: "M", value: 214 },
  { day: "T", value: 232 },
  { day: "W", value: 248 },
  { day: "T", value: 237 },
  { day: "F", value: 270 },
  { day: "S", value: 301 },
  { day: "S", value: 284 },
];

export const mockAttention = [
  {
    count: 12,
    title: "Seller applications",
    subtitle: "Waiting for approval",
    tone: "warning" as const,
    to: "/vendors?status=pending",
  },
  {
    count: 5,
    title: "Flagged products",
    subtitle: "Reported by customers",
    tone: "danger" as const,
    to: "/products?flagged=1",
  },
  {
    count: 8,
    title: "Refund requests",
    subtitle: "Older than 48 hours",
    tone: "info" as const,
    to: "/transactions?type=refund",
  },
  {
    count: 3,
    title: "Payouts on hold",
    subtitle: "Missing bank details",
    tone: "neutral" as const,
    to: "/payouts?status=hold",
  },
];

export const mockRecentOrders: {
  id: string;
  customer: string;
  seller: string;
  date: string;
  amount: number;
  status: OrderStatus;
}[] = [
  {
    id: "#ORD-18482",
    customer: "Riya Sharma",
    seller: "Sonic Hub",
    date: "Today, 10:42",
    amount: 2499,
    status: "processing",
  },
  {
    id: "#ORD-18481",
    customer: "Aman Verma",
    seller: "EcoSip",
    date: "Today, 09:15",
    amount: 1296,
    status: "shipped",
  },
  {
    id: "#ORD-18480",
    customer: "Neha Gupta",
    seller: "Clay Studio",
    date: "Yesterday",
    amount: 899,
    status: "delivered",
  },
  {
    id: "#ORD-18479",
    customer: "Karan Mehta",
    seller: "Stride Co.",
    date: "Yesterday",
    amount: 2199,
    status: "cancelled",
  },
  {
    id: "#ORD-18478",
    customer: "Pooja Singh",
    seller: "Wick & Co.",
    date: "2 days ago",
    amount: 798,
    status: "delivered",
  },
];

// mock for now — replaced by the customers API later
export type Customer = {
  id: string;
  firstName: string;
  lastName?: string;
  email: string;
  imageUrl?: string;
  countryCode: string;
  phone: string;
  orders: number;
  totalSpent: number;
  isOnline: boolean;
  lastOrder: string;
  joined: string;
  status: string;
};

export const mockCustomers: Customer[] = [
  {
    id: "c1",
    firstName: "Vishal",
    lastName: "Chaudhary",
    email: "vishalchaudhary5736@gmail.com",
    countryCode: "+91",
    phone: "98765 43210",
    orders: 12,
    totalSpent: 18450,
    lastOrder: "Today",
    isOnline: false,
    joined: "12 Jan 2026",
    status: "Active",
  },
  {
    id: "c2",
    firstName: "Rahul",
    lastName: "Chaudhary",
    email: "rahulchaudhary3657@gmail.com",
    imageUrl: "https://i.pravatar.cc/80?img=12",
    countryCode: "+91",
    phone: "91234 56789",
    orders: 3,
    totalSpent: 4299,
    isOnline: true,
    lastOrder: "3 days ago",
    joined: "02 Mar 2026",
    status: "Inactive",
  },
  {
    id: "c3",
    firstName: "Ajikya",
    lastName: "Rahane",
    email: "ajikyarahane3336@gmail.com",
    countryCode: "+91",
    phone: "99887 76655",
    orders: 0,
    totalSpent: 0,
    lastOrder: "—",
    isOnline: true,
    joined: "28 Sep 2026",
    status: "Active",
  },
  {
    id: "c4",
    firstName: "Nirmal",
    email: "nirmal5736@gmail.com",
    countryCode: "+91",
    isOnline: true,
    phone: "90011 22334",
    orders: 27,
    totalSpent: 52300,
    lastOrder: "Yesterday",
    joined: "15 Aug 2025",
    status: "Active",
  },
];
