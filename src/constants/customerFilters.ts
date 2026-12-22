import { CustomerStatus } from "../types/dashboard";

export const customerFilters = [
  {
    key: "joined",
    label: "Joined",
    options: [
      { value: "", label: "Joined: any time" },
      { value: "7d", label: "Last 7 days" },
      { value: "30d", label: "Last 30 days" },
      { value: "year", label: "This year" },
    ],
  },
  {
    key: "emailStatus",
    label: "Email status",
    options: [
      { value: "", label: "Email: any" },
      { value: "verified", label: "Verified" },
      { value: "unverified", label: "Not verified" },
    ],
  },
] as const;

export const sortOptions = [
  { value: "newest", label: "Sort: newest first" },
  { value: "spent_desc", label: "Total spent: high to low" },
  { value: "orders_desc", label: "Most orders" },
  { value: "last_active", label: "Last active" },
];

export const STATUS = [
  { value: CustomerStatus.ACTIVE, label: "Active" },
  { value: CustomerStatus.INACTIVE, label: "Inactive" },
  { value: CustomerStatus.BLOCKED, label: "Blocked" },
  { value: CustomerStatus.DELETED, label: "Deleted" },
];

export const SecuritySetting = {
  title: "Security",
  subTitle:
    "Manage two-factor authentication, recovery codes, and password settings.",
};

export const SETTINGS_MENU = [
  {
    label: "General",
    path: "/settings/general",
    header: {
      title: "General settings",
      subtitle:
        "Manage marketplace profile, contact details, and regional preferences.",
    },
  },
  {
    label: "Tax & GST",
    path: "/settings/tax",
    header: {
      title: "Tax & GST",
      subtitle: "Configure tax rates, GST rules, and invoice tax calculations.",
    },
  },
  {
    label: "Commission",
    path: "/settings/commission",
    header: {
      title: "Commission",
      subtitle:
        "Set default marketplace commission rates and category fee tiers.",
    },
  },
  {
    label: "Fees",
    path: "/settings/fees",
    header: {
      title: "Fees",
      subtitle:
        "Manage platform service fees, processing charges, and payout deductions.",
    },
  },
  {
    label: "Delivery charges",
    path: "/settings/delivery",
    header: {
      title: "Delivery charges",
      subtitle:
        "Rules used to calculate shipping rates and delivery fees for new orders.",
    },
  },
  {
    label: "Payment gateway",
    path: "/settings/payment-gateway",
    header: {
      title: "Payment gateway",
      subtitle:
        "Connect and configure payment providers, API keys, and checkout methods.",
    },
  },
  {
    label: "Security",
    path: "/settings/security",
    header: {
      title: "Security",
      subtitle:
        "Manage two-factor authentication, recovery codes, and password settings.",
    },
  },
];
