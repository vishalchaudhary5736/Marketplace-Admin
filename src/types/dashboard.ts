import type { customer, User, UserAddress } from "./auth";

export const CustomerStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  BLOCKED: "BLOCKED",
  DELETED: "DELETED",
} as const;

export type CustomerStatus =
  (typeof CustomerStatus)[keyof typeof CustomerStatus];

export type Orders = "desc" | "asc";

export interface customerFilters {
  status?: CustomerStatus;
  isEmailVerified?: boolean;
}

export interface customerPayload {
  pageNo: number;
  pageLimit: number;
  search?: string;
  filters: customerFilters;
}

export interface updateStatusResponse {
  success: string;
  message: string;
}

export interface customerDetailResponse {
  success: string;
  data: {
    customer: User;
    addresses: UserAddress[];
  };
}

export interface updateStatusPayload {
  status: string;
  userId: string;
}

export interface customerResponse {
  success: boolean;
  message: string;
  data: {
    customerList: customer[];
    customerCount: number;
    analytics: AccountAnalytics;
  };
}

export interface AccountAnalytics {
  id: string;
  totalCustomer: number;
  activeCustomer: number;
  deactivatedCustomer: number;
  blockedCustomer: number;
}
