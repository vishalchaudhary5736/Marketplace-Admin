import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types/auth";

type initialState = {
  user: User | null;
  accessToken: string | null;
  tempToken: string | null;
  nextStep: string | null;
};

const initialState: initialState = {
  user: null,
  accessToken: null,
  tempToken: null,
  nextStep: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setTempAuth: (
      state,
      action: PayloadAction<{ tempToken: string; nextStep: string }>,
    ) => {
      state.tempToken = action.payload.tempToken;
      state.nextStep = action.payload.nextStep;
    },

    setCredentials: (
      state,
      action: PayloadAction<{
        user: User;
        accessToken: string;
      }>,
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
    },

    setAccessToken: (state, action: PayloadAction<{ accessToken: string }>) => {
      state.accessToken = action.payload.accessToken;
    },
    setUserDetail: (
      state,
      action: PayloadAction<{ user: Partial<User>; accessToken?: string }>,
    ) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload.user,
        };
      }
      if (action.payload.accessToken)
        state.accessToken = action.payload.accessToken;
    },
    removeCredentials: (state) => {
      state.accessToken = null;
      state.user = null;
      state.tempToken = null;
      state.nextStep = null;
    },
  },
});

export const {
  setCredentials,
  removeCredentials,
  setAccessToken,
  setUserDetail,
  setTempAuth,
} = authSlice.actions;
export default authSlice.reducer;
