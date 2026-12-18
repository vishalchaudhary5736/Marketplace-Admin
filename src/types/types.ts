export type OTP_TYPE = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  style?: string;
};
