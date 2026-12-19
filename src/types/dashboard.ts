import type { customer } from "./auth";

export interface customerPayload {
  pageNo: number;
  pageLimit: number;
  search?: string;
  filters?: {
    orderField?: string;
    orderValue?: string;
  };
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
