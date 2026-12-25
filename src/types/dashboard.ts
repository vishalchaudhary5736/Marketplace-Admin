import { string } from "zod";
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
    activeSession: UserSessionType[] | [];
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

export const SessionStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;

export type SessionStatus = (typeof SessionStatus)[keyof typeof SessionStatus];

export interface UserSessionType {
  id: string;
  sessionId: string;
  userId: string;
  userAgent?: string;
  platform?: string;
  language?: string;
  status: SessionStatus;
  createdAt: string;
  inactiveAt: string;
  os?: string;
  platformVersion?: string;
  osVersion: string | null;
  deviceType: string | null;
  deviceModel: string | null;
}
