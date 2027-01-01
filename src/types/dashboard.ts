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
    callHistory: CallHistory[] | [];
    pagination: {
      pageNo: number;
      pageLimit: number;
      totalRecords: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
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

export const CallStatus = {
  RINGING: "RINGING", //Caller initiates a call and waits for the receiver.
  ACCEPTED: "ACCEPTED", //Receiver accepts the incoming call, but media connection is not yet established.
  CONNECTED: "CONNECTED", //Both participants have established the Agora media connection.
  REJECTED: "REJECTED", //Receiver explicitly declines the incoming call.
  MISSED: "MISSED", //Receiver does not answer within the ringing timeout.
  CANCELLED: "CANCELLED", //Caller cancels before the receiver accepts.
  ENDED: "ENDED", //Either participant ends an accepted or connected call.
  BUSY: "BUSY", //Receiver is already involved in another call.
  FAILED: "FAILED", //Call cannot be established or continued due to a technical failure.
} as const;

export type CallStatus = (typeof CallStatus)[keyof typeof CallStatus];

export interface RemoteUser {
  uid: string | number;
  hasAudio: boolean;
  hasVideo: boolean;
}

export interface CallDetail {
  remoteUser: number;
  totalUser: number;
  users: RemoteUser[];
  isConnected: boolean;
}

export type CallType = "AUDIO" | "VIDEO";
export type CallParticipantRole = "CALLER" | "RECEIVER";
export type CallParticipantStatus =
  | "RINGING"
  | "ACCEPTED"
  | "JOINED"
  | "LEFT"
  | "REJECTED"
  | "MISSED"
  | "CANCELLED"
  | "BUSY"
  | "FAILED"
  | "ENDED";

export const CallStatusLable = {
  RINGING: "Ringing", //Caller initiates a call and waits for the receiver.
  ACCEPTED: "Accepted", //Receiver accepts the incoming call, but media connection is not yet established.
  JOINED: "Joined", //Receiver accepts the incoming call, but media connection is not yet established.
  LEFT: "Left", //Receiver accepts the incoming call, but media connection is not yet established.
  CONNECTED: "Connected", //Both participants have established the Agora media connection.
  REJECTED: "Rejected", //Receiver explicitly declines the incoming call.
  MISSED: "Missed", //Receiver does not answer within the ringing timeout.
  CANCELLED: "Cancelled", //Caller cancels before the receiver accepts.
  ENDED: "Ended", //Either participant ends an accepted or connected call.
  BUSY: "Busy", //Receiver is already involved in another call.
  FAILED: "Failed", //Call cannot be established or continued due to a technical failure.
};

export type CallHistory = {
  id: string;
  callId: string;
  callerId: string;
  channelName: string;
  callType: CallType;
  status: CallStatus;
  acceptedAt: string | null;
  connectedAt: string | null;
  endedAt: string | null;
  endedBy: string | null;
  duration: number;
  createdAt: string;
  updatedAt: string;
  caller: CallUser;
  participants: CallParticipant[];
};

export type CallUser = {
  id: string;
  firstName: string;
  lastName: string;
  avatarUrl: string | null;
};

export type CallParticipant = {
  id: string;
  role: CallParticipantRole;
  status: CallParticipantStatus;
  duration: number;
  reason: string | null;
  joinedAt: string | null;
  leftAt: string | null;
};
