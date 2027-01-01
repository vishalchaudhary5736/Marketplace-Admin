import type {
  customerDetailResponse,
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
        !error && result?.success ? ["CustomerList", "Customer"] : [],
    }),

    customerDetails: builder.query<
      customerDetailResponse,
      { id: string; pageNo: number; pageLimit: number }
    >({
      query: (params) => ({
        url: `admin/dashboard/customer/${params.id}`,
        method: "GET",
        params: {
          pageNo: params.pageNo,
          pageLimit: params.pageLimit,
        },
      }),
      providesTags: ["Customer"],
    }),

    customerSignOut: builder.mutation<
      { success: boolean; message: string },
      { id: string }
    >({
      query: (body) => ({
        url: "admin/dashboard/customer/sign-out",
        method: "POST",
        body,
      }),
    }),
    revokeCustomerSession: builder.mutation<
      { success: boolean; message: string },
      { userId: string; sessionId: string }
    >({
      query: (body) => ({
        url: "admin/dashboard/customer/revoke-session",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Customer"],
    }),
  }),
});

export const {
  useCustomersQuery,
  useUpdateStatusMutation,
  useCustomerDetailsQuery,
  useCustomerSignOutMutation,
  useRevokeCustomerSessionMutation,
} = dashboardApi;
