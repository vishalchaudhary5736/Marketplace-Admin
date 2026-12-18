import { setUserDetail } from "../app/authSlice";
import type { User } from "../types/auth";
import { baseApi } from "./baseApi";

export const settingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    me: builder.query<
      { success: boolean; message: string; adminDetail: User },
      void
    >({
      query: () => "/admin/auth/me",
      providesTags: ["Admin"],
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;

          dispatch(setUserDetail({ user: data.adminDetail }));
        } catch (error) {
          console.error("Failed to fetch user details", error);
        }
      },
    }),
    disableTwoFa: builder.mutation<
      { success: boolean; message: string },
      {
        code: string;
        password: string;
      }
    >({
      query: (body) => ({
        url: "/admin/twoFa/disable-2fa",
        method: "POST",
        body,
      }),
      invalidatesTags: (result, error) =>
        !error && result?.success ? ["Admin"] : [],
    }),
    generateRecoveryCodes: builder.mutation<
      {
        success: boolean;
        message: string;
        data: { recoveryCodes: string[] };
      },
      { password: string }
    >({
      query: (body) => ({
        url: "/admin/twoFa/recovery-code",
        method: "POST",
        body,
      }),
    }),
    changePassword: builder.mutation<
      { success: boolean; message: string },
      { oldPassword: string; password: string }
    >({
      query: (body) => ({
        url: "/admin/auth/change-password",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useDisableTwoFaMutation,
  useMeQuery,
  useGenerateRecoveryCodesMutation,
  useChangePasswordMutation,
} = settingApi;
