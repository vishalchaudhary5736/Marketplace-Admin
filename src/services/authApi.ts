import { baseApi } from "./baseApi";
import type {
  ConfirmTwoFaSetupResponse,
  LoginPayload,
  LoginResponse,
  TwoFaResetResponse,
  TwoFaSetupResponse,
  TwoFaVerificationPayload,
  TwoFaVerificationResponse,
} from "../types/auth";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
type ConfirmTwoFaSetupPayload = TwoFaVerificationPayload & {
  refetchMe?: boolean;
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginPayload>({
      query: (body) => ({ url: "/admin/auth/login", method: "POST", body }),
    }),

    twoFaSetup: builder.mutation<TwoFaSetupResponse, void>({
      query: () => ({ url: "/admin/twoFa/setup", method: "POST" }),
    }),

    confirmTwoFaSetup: builder.mutation<
      ConfirmTwoFaSetupResponse,
      TwoFaVerificationPayload & { refetchMe?: boolean }
    >({
      query: ({ refetchMe, ...body }) => ({
        url: "/admin/twoFa/setup-confirm",
        method: "POST",
        body,
        invalidatesTags: (
          result: ConfirmTwoFaSetupResponse | undefined,
          error: FetchBaseQueryError | undefined,
          arg: ConfirmTwoFaSetupPayload,
        ) => (result?.success && !error && arg.refetchMe ? ["Admin"] : []),
      }),
    }),

    twoFaVerify: builder.mutation<
      TwoFaVerificationResponse,
      TwoFaVerificationPayload
    >({
      query: (body) => ({
        url: "/admin/twoFa/verify-2fa",
        method: "POST",
        body,
      }),
    }),

    twoFaReset: builder.mutation<TwoFaSetupResponse, void>({
      query: (body) => ({
        url: "/admin/auth/2fa/reset",
        method: "POST",
        body,
      }),
    }),

    TwoFaBackup: builder.mutation<
      TwoFaVerificationResponse,
      TwoFaVerificationPayload
    >({
      query: (body) => ({
        url: "/admin/auth/2fa/recovery",
        method: "POST",
        body,
      }),
    }),

    logout: builder.mutation<TwoFaResetResponse, void>({
      query: (body) => ({
        url: "/admin/auth/logout",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useTwoFaSetupMutation,
  useConfirmTwoFaSetupMutation,
  useTwoFaVerifyMutation,
  useTwoFaResetMutation,
  useLogoutMutation,
  useTwoFaBackupMutation,
} = authApi;
