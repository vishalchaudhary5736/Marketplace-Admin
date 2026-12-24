import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../app/store";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";
import { removeCredentials } from "../app/authSlice";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const { accessToken, tempToken } = (getState() as RootState).auth;
    const token = accessToken ?? tempToken;
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return headers;
  },
});

const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  const noLogoutEndpoints = ["login"];

  if (
    result.error?.status === 401 &&
    !noLogoutEndpoints.includes(api.endpoint)
  ) {
    api.dispatch(removeCredentials());
    window.location.replace("/login");
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithAuth,
  tagTypes: ["Admin", "CustomerList", "Customer"],
  endpoints: () => ({}),
});
