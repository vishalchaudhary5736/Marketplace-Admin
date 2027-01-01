import {
  LayoutDashboard,
  ShoppingCart,
  ArrowLeftRight,
  Truck,
  Users,
  Store,
  MessageSquare,
  Package,
  Tags,
  Wallet,
  BarChart3,
  Mail,
  Bell,
  Shield,
  Settings,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  path: string;
  icon: LucideIcon;
  badgeKey?: "dispatch" | "vendors" | "messages" | "products";
};

export const navItems: NavItem[] = [
  { label: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { label: "Orders", path: "/orders", icon: ShoppingCart },
  { label: "Transactions", path: "/transactions", icon: ArrowLeftRight },
  { label: "Dispatch", path: "/dispatch", icon: Truck, badgeKey: "dispatch" },
  { label: "Delivery partners", path: "/delivery-partners", icon: Truck },
  { label: "Vendors", path: "/vendors", icon: Store, badgeKey: "vendors" },
  { label: "Customers", path: "/customers", icon: Users },
  { label: "Test Call", path: "/test-call", icon: Users },
  {
    label: "Messages",
    path: "/messages",
    icon: MessageSquare,
    badgeKey: "messages",
  },
  { label: "Products", path: "/products", icon: Package, badgeKey: "products" },
  { label: "Categories", path: "/categories", icon: Tags },
  { label: "Payouts", path: "/payouts", icon: Wallet },
  { label: "Reports", path: "/reports", icon: BarChart3 },
  { label: "Email templates", path: "/email-templates", icon: Mail },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Admin team", path: "/admin-team", icon: Shield },
  { label: "Settings", path: "/settings", icon: Settings },
];
