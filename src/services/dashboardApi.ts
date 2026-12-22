import type {
  customerPayload,
  customerResponse,
  updateStatusPayload,
  updateStatusResponse,
} from "../types/dashboard";
import { baseApi } from "./baseApi";

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    customers: builder.query<customerResponse, customerPayload>({
      query: (params) => {
        const queryParams = {
          ...params,
          filters: JSON.stringify(params.filters ?? {}),
        };

        console.log("Original params:", params);
        console.log("Modified params:", queryParams);
        console.log("Filters type:", typeof queryParams.filters);

        return {
          url: "admin/dashboard/customers",
          method: "GET",
          params: queryParams,
        };
      },
      providesTags: ["CustomerList"],
    }),

    updateStatus: builder.mutation<updateStatusResponse, updateStatusPayload>({
      query: (params) => ({
        url: "admin/dashboard/update-account-status",
        method: "PATCH",
        params: params,
      }),
      invalidatesTags: (result, error) =>
        !error && result?.success ? ["CustomerList"] : [],
    }),
  }),
});

export const { useCustomersQuery, useUpdateStatusMutation } = dashboardApi;
