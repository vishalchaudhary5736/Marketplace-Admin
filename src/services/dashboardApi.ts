import type { customerPayload, customerResponse } from "../types/dashboard";
import { baseApi } from "./baseApi";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    customers: builder.query<customerResponse, customerPayload>({
      query: () => "admin/dashboard/customers",
    }),
  }),
});

export const { useCustomersQuery } = dashboardApi;
