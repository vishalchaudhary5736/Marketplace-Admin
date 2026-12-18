import { Eye, EyeOff, KeyRound, Monitor, ShieldCheck } from "lucide-react";
import {
  useChangePasswordMutation,
  useDisableTwoFaMutation,
  useGenerateRecoveryCodesMutation,
  useMeQuery,
} from "../../services/settingApi";
import {
  useConfirmTwoFaSetupMutation,
  useTwoFaSetupMutation,
} from "../../services/authApi";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "../../constants/helperFun";
import { useEffect, useState } from "react";
import { Qrcode } from "../../components/TwoFaAuth/Qrcode";
import { OtpInput } from "../../components/OtpInput";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../app/authSlice";
import { useNavigate } from "react-router-dom";
import { NAVIGATION_SCREENS } from "../../utils/NavigationScreens";

export function SecuritySettingPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Two-factor authentication states
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [copied, setCopied] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [setupEnable, setSetupEnable] = useState<{
    qrCode: string;
    manualEntryKey: string;
  } | null>(null);

  // Recovery code states
  const [isRecoveryFormOpen, setIsRecoveryFormOpen] = useState(false);
  const [recoveryPassword, setRecoveryPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Change password states
  const [isChangePasswordFormOpen, setIsChangePasswordFormOpen] =
    useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Queries
  const {
    data,
    isLoading: isMeLoading,
    isFetching: isMeFetching,
    isError,
    error,
    refetch,
  } = useMeQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  // Mutations
  const [disableTwoFa, { isLoading: isDisabling }] = useDisableTwoFaMutation();

  const [twoFaSetup, { isLoading: is2faLoading }] = useTwoFaSetupMutation();

  const [confirmTwoFaSetup, { isLoading: is2faConfirm }] =
    useConfirmTwoFaSetupMutation();

  const [generateRecoveryCodes, { isLoading: isGeneratingRecoveryCodes }] =
    useGenerateRecoveryCodesMutation();

  const [changePassword, { isLoading: isChangePassword }] =
    useChangePasswordMutation();

  const adminDetail = data?.adminDetail;

  const isProcessing =
    isDisabling ||
    is2faLoading ||
    is2faConfirm ||
    isGeneratingRecoveryCodes ||
    isChangePassword;

  // Change password validation
  const isPasswordSame = oldPassword.length > 0 && oldPassword === newPassword;

  const isPasswordMismatch =
    confirmPassword.length > 0 && newPassword !== confirmPassword;

  const isChangePasswordValid =
    oldPassword.length > 0 &&
    newPassword.length >= 8 &&
    newPassword === confirmPassword &&
    oldPassword !== newPassword;

  // Handle query errors
  useEffect(() => {
    if (error) {
      toast.error(getApiErrorMessage(error));
    }
  }, [error]);

  // Close two-factor authentication form
  function closeForm() {
    setIsFormOpen(false);
    setSetupEnable(null);
    setOtp("");
    setCode("");
    setPassword("");
    setCopied(false);
  }

  // Close recovery code form
  function closeRecoveryForm() {
    setIsRecoveryFormOpen(false);
    setRecoveryPassword("");
    setShowPassword(false);
  }

  // Close change password form
  function closeChangePasswordForm() {
    setIsChangePasswordFormOpen(false);

    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");

    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  }

  // Open or close enable/disable 2FA form
  async function handleEnableDisableTwoFa() {
    if (!adminDetail || isProcessing) return;

    if (isFormOpen) {
      closeForm();
      return;
    }

    closeRecoveryForm();
    closeChangePasswordForm();

    try {
      if (!adminDetail.twoFactorEnabled) {
        const response = await twoFaSetup().unwrap();

        setSetupEnable({
          qrCode: response.data.qrCode,
          manualEntryKey: response.data.manualEntryKey,
        });
      }

      setIsFormOpen(true);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  // Disable two-factor authentication
  async function handleDisableTwoFa() {
    if (!/^\d{6}$/.test(code) || !password || isProcessing) {
      return;
    }

    try {
      const response = await disableTwoFa({
        code,
        password,
      }).unwrap();

      toast.success(response.message);

      closeForm();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  // Confirm two-factor authentication setup
  async function handle2faVerification() {
    if (!/^\d{6}$/.test(otp) || !setupEnable || isProcessing) {
      return;
    }

    try {
      const response = await confirmTwoFaSetup({
        code: otp,
        refetchMe: true,
      }).unwrap();

      dispatch(
        setCredentials({
          user: response.data.userDetail,
          accessToken: response.data.accessToken,
        }),
      );

      navigate(NAVIGATION_SCREENS.RECOVERY_CODE, {
        replace: true,
        state: {
          recoveryCodes: response.data.recoveryCodes.codes,
        },
      });

      toast.success("Two-factor authentication completed");

      closeForm();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  // Toggle recovery code form
  function handleToggleRecoveryForm() {
    if (!adminDetail?.twoFactorEnabled || isProcessing) {
      return;
    }

    if (isRecoveryFormOpen) {
      closeRecoveryForm();
      return;
    }

    closeForm();
    closeChangePasswordForm();

    setIsRecoveryFormOpen(true);
  }

  // Generate recovery codes
  async function handleGenerateRecoveryCodes() {
    if (!recoveryPassword || !adminDetail?.twoFactorEnabled || isProcessing) {
      return;
    }

    try {
      const response = await generateRecoveryCodes({
        password: recoveryPassword,
      }).unwrap();

      closeRecoveryForm();

      toast.success(response.message);

      navigate(NAVIGATION_SCREENS.RECOVERY_CODE, {
        state: {
          recoveryCodes: response.data.recoveryCodes,
        },
      });
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  // Toggle change password form
  function handleToggleChangePasswordForm() {
    if (isProcessing) return;

    if (isChangePasswordFormOpen) {
      closeChangePasswordForm();
      return;
    }

    closeForm();
    closeRecoveryForm();

    setIsChangePasswordFormOpen(true);
  }

  // Change password
  async function handleChangePassword() {
    if (!isChangePasswordValid || isProcessing) {
      return;
    }

    try {
      const response = await changePassword({
        oldPassword,
        password: newPassword,
      }).unwrap();

      toast.success(response.message);

      closeChangePasswordForm();
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    }
  }

  // Copy manual entry key
  async function copySetupKey() {
    if (!setupEnable) return;

    try {
      await navigator.clipboard.writeText(setupEnable.manualEntryKey);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Failed to copy setup key");
    }
  }

  // Initial loading
  if (isMeLoading) {
    return (
      <div className="text-[#A3ABB6] p-5">Loading security settings...</div>
    );
  }

  // Query error without cached data
  if (isError && !adminDetail) {
    return (
      <div className="flex flex-col items-start gap-3 p-5">
        <p className="text-red-500 text-sm">{getApiErrorMessage(error)}</p>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isMeFetching}
          className="border border-[#343A42] rounded-md px-4 py-2
          text-white cursor-pointer disabled:opacity-50"
        >
          {isMeFetching ? "Retrying..." : "Try again"}
        </button>
      </div>
    );
  }

  if (!adminDetail) return null;

  return (
    <div className="flex flex-col gap-3 w-full lg:w-3/5 min-w-0">
      {/* Two-factor authentication */}
      <div className="flex flex-col gap-4 p-5.5 border border-[#22262C] rounded-xl bg-[#181B20]">
        {/* Header */}
        <div className="pb-6 border-b border-[#22262C] text-white">
          <h1 className="text-xl">Two-factor authentication</h1>

          <p className="mt-3 text-[13px] font-extralight text-[#A3ABB6]">
            Add an extra layer of security to your admin panel
          </p>
        </div>

        {/* Current 2FA status */}
        <div className="mt-3 flex gap-3">
          <div className="flex justify-center items-center">
            <div
              className={`p-3 rounded-lg bg-[#1c1f24] ${
                adminDetail.twoFactorEnabled ? "text-[#139B2B]" : "text-red-500"
              }`}
            >
              <ShieldCheck />
            </div>
          </div>

          <div className="flex flex-col text-white min-w-0">
            <h2 className="text-[18px]">Authenticator app</h2>

            <p
              className={`text-sm ${
                adminDetail.twoFactorEnabled ? "text-[#139B2B]" : "text-red-500"
              }`}
            >
              {adminDetail.twoFactorEnabled ? "Enabled" : "Disabled"}
            </p>

            <p className="text-[15px] text-[#A3ABB6]">
              Google Authenticator or Microsoft Authenticator
            </p>
          </div>
        </div>

        {/* Enable/Disable button */}
        <button
          type="button"
          disabled={isProcessing || isMeFetching}
          onClick={handleEnableDisableTwoFa}
          className={`w-full rounded-lg border px-4 py-2.5
          text-sm font-medium transition-colors duration-200
          cursor-pointer disabled:opacity-50
          disabled:cursor-not-allowed ${
            adminDetail.twoFactorEnabled
              ? "border-red-500/60 text-red-500 hover:bg-red-500/10"
              : "border-[#343A42] text-[#9DB8F5] hover:bg-[#22304F]"
          }`}
        >
          {is2faLoading
            ? "Generating QR code..."
            : adminDetail.twoFactorEnabled
              ? "Disable two-factor authentication"
              : "Enable two-factor authentication"}
        </button>

        {/* Animated 2FA form */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isFormOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
          inert={!isFormOpen}
        >
          <div className="min-h-0 min-w-0 overflow-hidden">
            {adminDetail.twoFactorEnabled ? (
              /* Disable 2FA form */
              <div className="p-4 border border-[#22262C] rounded-lg flex flex-col gap-4">
                <div className="text-white">
                  <h1 className="text-xl">Disable two-factor authentication</h1>

                  <p className="mt-3 text-[13px] font-extralight text-[#A3ABB6]">
                    Confirm your password and authenticator code before
                    disabling 2FA
                  </p>
                </div>

                <div className="flex flex-col gap-3 text-[#A3ABB6]">
                  {/* Password */}
                  <input
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Current password"
                    disabled={isDisabling}
                    className="border border-[#22262C] rounded-4xl
                    py-2 px-4 outline-none focus:border-[#9DB8F5]"
                  />

                  {/* Authenticator code */}
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="6-digit authenticator code"
                    disabled={isDisabling}
                    className="border border-[#22262C] rounded-4xl
                    py-2 px-4 outline-none focus:border-[#9DB8F5]"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={code.length !== 6 || !password || isProcessing}
                    onClick={handleDisableTwoFa}
                    className="flex-1 rounded-lg border border-[#22262C]
                    px-4 py-2.5 text-sm font-medium text-white
                    bg-[#173F99] hover:bg-blue-700 transition-colors
                    cursor-pointer disabled:opacity-50
                    disabled:cursor-not-allowed"
                  >
                    {isDisabling
                      ? "Disabling..."
                      : "Disable two-factor authentication"}
                  </button>

                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={closeForm}
                    className="shrink-0 rounded-lg border border-[#22262C]
                    px-4 py-2.5 text-sm font-medium text-white
                    hover:bg-white hover:text-black transition-colors
                    cursor-pointer disabled:opacity-50
                    disabled:cursor-not-allowed"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : setupEnable ? (
              /* Enable 2FA form */
              <div className="p-4 border border-[#22262C] rounded-lg flex flex-col gap-3 min-w-0">
                <Qrcode
                  qrCode={setupEnable.qrCode}
                  manualEntryKey={setupEnable.manualEntryKey}
                  copied={copied}
                  copySetupKey={copySetupKey}
                />

                <div className="border border-[#22262C] p-2 rounded-lg">
                  <OtpInput
                    length={6}
                    value={otp}
                    onChange={setOtp}
                    style="bg-transparent! text-[#9DB8F5]!"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={otp.length !== 6 || isProcessing}
                    onClick={handle2faVerification}
                    className="flex-1 rounded-lg border border-[#22262C]
                    px-4 py-2.5 text-sm font-medium text-white
                    hover:bg-white hover:text-black transition-colors
                    cursor-pointer disabled:opacity-50
                    disabled:cursor-not-allowed"
                  >
                    {is2faConfirm ? "Verifying..." : "Verify Two-factor code"}
                  </button>

                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={closeForm}
                    className="shrink-0 rounded-lg border border-[#22262C]
                    px-4 py-2.5 text-sm font-medium text-white
                    hover:bg-white hover:text-black transition-colors
                    cursor-pointer disabled:opacity-50
                    disabled:cursor-not-allowed"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Recovery codes */}
      <div className="flex flex-col gap-4 p-5.5 border border-[#22262C] rounded-xl bg-[#181B20]">
        {/* Header */}
        <div className="pb-2 text-white">
          <h1 className="text-xl">Recovery codes</h1>

          <p className="mt-3 text-[13px] font-extralight text-[#A3ABB6]">
            Use recovery codes when you lose access to your authenticator app
          </p>
        </div>

        {/* Recovery code status */}
        <div className="mt-2 flex gap-3">
          <div className="flex justify-center items-center">
            <div
              className={`p-3 rounded-lg bg-[#1c1f24] ${
                adminDetail.twoFactorEnabled
                  ? "text-[#139B2B]"
                  : "text-[#A3ABB6]"
              }`}
            >
              <KeyRound />
            </div>
          </div>

          <div className="flex flex-col text-white">
            <h2 className="text-[18px]">Recovery codes</h2>

            <p className="text-[#A3ABB6] text-sm">
              {adminDetail.twoFactorEnabled
                ? "Generate new backup codes for your account"
                : "Enable two-factor authentication first"}
            </p>
          </div>
        </div>

        {/* Toggle recovery form */}
        <button
          type="button"
          disabled={
            !adminDetail.twoFactorEnabled || isProcessing || isMeFetching
          }
          onClick={handleToggleRecoveryForm}
          className="w-full rounded-lg border border-[#22262C]
          px-4 py-2.5 text-sm font-medium text-white
          hover:bg-white hover:text-black transition-colors
          cursor-pointer disabled:opacity-50
          disabled:cursor-not-allowed"
        >
          Generate recovery codes
        </button>

        {/* Animated recovery code form */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isRecoveryFormOpen && adminDetail.twoFactorEnabled
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
          inert={!isRecoveryFormOpen || !adminDetail.twoFactorEnabled}
        >
          <div className="min-h-0 min-w-0 overflow-hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerateRecoveryCodes();
              }}
              className="p-4 border border-[#22262C]
              rounded-lg flex flex-col gap-4"
            >
              {/* Form header */}
              <div className="text-white">
                <h1 className="text-xl">Generate new recovery codes</h1>

                <p className="mt-3 text-[13px] font-extralight text-[#A3ABB6]">
                  Confirm your current password to generate new recovery codes.
                </p>
              </div>

              {/* Warning */}
              <div
                className="rounded-lg border border-yellow-500/20
                bg-yellow-500/5 p-3"
              >
                <p className="text-sm text-yellow-500">
                  Generating new recovery codes will invalidate all your
                  previous recovery codes.
                </p>
              </div>

              {/* Password field */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="recoveryPassword"
                  className="text-sm text-[#A3ABB6]"
                >
                  Current password
                </label>

                <div className="relative w-full">
                  <input
                    id="recoveryPassword"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={recoveryPassword}
                    onChange={(e) => setRecoveryPassword(e.target.value)}
                    placeholder="Enter current password"
                    disabled={isGeneratingRecoveryCodes}
                    className="w-full border border-[#22262C]
                    rounded-4xl py-2.5 pl-4 pr-12 outline-none
                    text-white focus:border-[#9DB8F5]
                    disabled:opacity-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    disabled={isGeneratingRecoveryCodes}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2
                    text-[#A3ABB6] hover:text-white transition-colors
                    cursor-pointer disabled:opacity-50"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={!recoveryPassword || isProcessing || isMeFetching}
                  className="flex-1 rounded-lg border
                  border-[#22262C] px-4 py-2.5
                  text-sm font-medium text-white
                  bg-[#173F99] hover:bg-blue-700
                  transition-colors cursor-pointer
                  disabled:opacity-50
                  disabled:cursor-not-allowed"
                >
                  {isGeneratingRecoveryCodes
                    ? "Generating..."
                    : "Generate recovery codes"}
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={closeRecoveryForm}
                  className="shrink-0 rounded-lg border
                  border-[#22262C] px-4 py-2.5
                  text-sm font-medium text-white
                  hover:bg-white hover:text-black transition-colors
                  cursor-pointer disabled:opacity-50
                  disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Password */}
      <div className="flex flex-col gap-4 p-5.5 border border-[#22262C] rounded-xl bg-[#181B20]">
        {/* Header */}
        <div className="pb-2 text-white">
          <h1 className="text-xl">Password</h1>

          <p className="mt-3 text-[13px] font-extralight text-[#A3ABB6]">
            Update your password to keep your account secure
          </p>
        </div>

        {/* Password status */}
        <div className="mt-2 flex gap-3">
          <div className="flex justify-center items-center">
            <div className="p-3 rounded-lg bg-[#1c1f24] text-[#139B2B]">
              <KeyRound />
            </div>
          </div>

          <div className="flex flex-col text-white">
            <h2 className="text-[18px]">Account password</h2>

            <p className="text-[#A3ABB6] text-sm">
              Use a strong and unique password for your account
            </p>
          </div>
        </div>

        {/* Toggle change password form */}
        <button
          type="button"
          disabled={isProcessing || isMeFetching}
          onClick={handleToggleChangePasswordForm}
          className="w-full rounded-lg border border-[#22262C]
          px-4 py-2.5 text-sm font-medium text-white
          hover:bg-white hover:text-black transition-colors
          cursor-pointer disabled:opacity-50
          disabled:cursor-not-allowed"
        >
          Change password
        </button>

        {/* Animated change password form */}
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isChangePasswordFormOpen
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
          inert={!isChangePasswordFormOpen}
        >
          <div className="min-h-0 min-w-0 overflow-hidden">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleChangePassword();
              }}
              className="p-4 border border-[#22262C]
              rounded-lg flex flex-col gap-4"
            >
              {/* Form header */}
              <div className="text-white">
                <h1 className="text-xl">Change your password</h1>

                <p className="mt-3 text-[13px] font-extralight text-[#A3ABB6]">
                  Enter your current password and choose a new password to
                  secure your account.
                </p>
              </div>

              {/* Current password */}
              <div className="flex flex-col gap-2">
                <label htmlFor="oldPassword" className="text-sm text-[#A3ABB6]">
                  Current password
                </label>

                <div className="relative w-full">
                  <input
                    id="oldPassword"
                    type={showOldPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    placeholder="Enter current password"
                    disabled={isChangePassword}
                    className="w-full border border-[#22262C]
                    rounded-4xl py-2.5 pl-4 pr-12 outline-none
                    text-white focus:border-[#9DB8F5]
                    disabled:opacity-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowOldPassword((prev) => !prev)}
                    disabled={isChangePassword}
                    aria-label={
                      showOldPassword
                        ? "Hide current password"
                        : "Show current password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2
                    text-[#A3ABB6] hover:text-white transition-colors
                    cursor-pointer disabled:opacity-50"
                  >
                    {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* New password */}
              <div className="flex flex-col gap-2">
                <label htmlFor="newPassword" className="text-sm text-[#A3ABB6]">
                  New password
                </label>

                <div className="relative w-full">
                  <input
                    id="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                    disabled={isChangePassword}
                    className={`w-full border rounded-4xl
                    py-2.5 pl-4 pr-12 outline-none text-white
                    disabled:opacity-50 ${
                      isPasswordSame ||
                      (newPassword.length > 0 && newPassword.length < 8)
                        ? "border-red-500"
                        : "border-[#22262C] focus:border-[#9DB8F5]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    disabled={isChangePassword}
                    aria-label={
                      showNewPassword
                        ? "Hide new password"
                        : "Show new password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2
                    text-[#A3ABB6] hover:text-white transition-colors
                    cursor-pointer disabled:opacity-50"
                  >
                    {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {isPasswordSame ? (
                  <p className="text-xs text-red-500">
                    New password must be different from your current password.
                  </p>
                ) : (
                  <p
                    className={`text-xs ${
                      newPassword.length > 0 && newPassword.length < 8
                        ? "text-red-500"
                        : "text-[#A3ABB6]"
                    }`}
                  >
                    Password must contain at least 8 characters.
                  </p>
                )}
              </div>

              {/* Confirm new password */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="confirmPassword"
                  className="text-sm text-[#A3ABB6]"
                >
                  Confirm new password
                </label>

                <div className="relative w-full">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    disabled={isChangePassword}
                    className={`w-full border rounded-4xl
                    py-2.5 pl-4 pr-12 outline-none text-white
                    disabled:opacity-50 ${
                      isPasswordMismatch
                        ? "border-red-500"
                        : "border-[#22262C] focus:border-[#9DB8F5]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    disabled={isChangePassword}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirmation password"
                        : "Show confirmation password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2
                    text-[#A3ABB6] hover:text-white transition-colors
                    cursor-pointer disabled:opacity-50"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                {isPasswordMismatch && (
                  <p className="text-xs text-red-500">
                    Passwords do not match.
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={
                    !isChangePasswordValid || isProcessing || isMeFetching
                  }
                  className="flex-1 rounded-lg border border-[#22262C]
                  px-4 py-2.5 text-sm font-medium text-white
                  bg-[#173F99] hover:bg-blue-700 transition-colors
                  cursor-pointer disabled:opacity-50
                  disabled:cursor-not-allowed"
                >
                  {isChangePassword
                    ? "Changing password..."
                    : "Change password"}
                </button>

                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={closeChangePasswordForm}
                  className="shrink-0 rounded-lg border border-[#22262C]
                  px-4 py-2.5 text-sm font-medium text-white
                  hover:bg-white hover:text-black transition-colors
                  cursor-pointer disabled:opacity-50
                  disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
