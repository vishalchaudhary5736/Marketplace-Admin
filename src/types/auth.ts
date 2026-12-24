export type Role = "CUSTOMER" | "VENDOR" | "ADMIN";
export type UserStatus = "ACTIVE" | "DELETED" | "INACTIVE" | "BLOCKED";
export type AccountType = "NORMAL" | "GOOGLE";

export type User = {
  id: string;
  email: string;
  emailVerifiedAt: string;
  isEmailVerified: boolean;
  mobileNumber?: string;
  countryCode?: string;
  agreeTerms: boolean;
  phoneVerifiedAt?: string;
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
  role: Role;
  status: UserStatus;
  lastLoginAt?: string;
  isSubAdmin: boolean;
  twoFactorEnabled?: boolean;
  twoFactorSetupCompleted?: boolean;
  recoveryCodes?: string[];
  dob?: string;
  gender?: string;
  accountType: AccountType;
  googleId?: string;
  mobileVerifiedAt?: string;
  isProfileSkip: boolean;
  failedLoginAttempts?: number;
  lockedUntil?: string;
  deletedAt?: string;
  twoFactorSecret: string;
  isOnline?: boolean;
  lastOnline?: string;
  totalOrders?: number;
  totalSpent?: string;
  lastOrder?: string;
  stripeCustomerId?: string;
  createdAt: string;
  updatedAt: string;
};

export type AddressType = "HOME" | "WORK" | "OTHER";
export type Address_Status = "ACTIVE" | "REMOVED";

export type UserAddress = {
  id: string;
  name: string;
  countryCode: string;
  mobileNumber: string;
  pincode: string;
  city: string;
  state: string;
  country: string;
  addressLine1?: string;
  addressLine2?: string;
  landmark?: string;
  addressType: AddressType;
  location?: any;
  isDefault: boolean;
  status: Address_Status;
};

export type customer = {
  id: string;
  firstName: string;
  lastName?: string;
  avatarUrl?: string;
  email: string;
  countryCode: string;
  mobileNumber: string;
  totalOrders?: string;
  totalSpent?: string;
  lastOrder?: string;
  createdAt: string;
  status: string;
  isOnline: boolean;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    tempToken: string;
    nextStep: string;
  };
};

export type TwoFaSetupResponse = {
  success: boolean;
  message: string;
  data: {
    qrCode: string;
    otpauthUrl: string;
    manualEntryKey: string;
    expiresIn: number;
  };
};

export type ConfirmTwoFaSetupResponse = {
  success: boolean;
  message: string;
  data: {
    userDetail: User;
    accessToken: string;
    nextStep: string;
    recoveryCodes: {
      message: String;
      codes: string[];
    };
  };
};

export type TwoFaVerificationPayload = {
  code: string;
};

export type TwoFaVerificationResponse = {
  success: boolean;
  message: string;
  data: {
    message: string;
    userDetail: User;
    accessToken: string;
    nextStep: string;
  };
};

export type TwoFaResetResponse = {
  success: boolean;
  message: string;
};

export type tabItems = {
  key: string;
  label: string;
  value: number | null;
};

export type tab = tabItems[];
