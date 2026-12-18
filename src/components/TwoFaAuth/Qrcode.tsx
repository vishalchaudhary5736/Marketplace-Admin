export function Qrcode({
  qrCode,
  manualEntryKey,
  copySetupKey,
  copied,
}: {
  qrCode: string | null | undefined;
  manualEntryKey: string | null | undefined;
  copySetupKey: () => void;
  copied: boolean;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-5 grow">
        <div className="p-2.5 rounded-[10px] bg-[#FFFFFF] m-auto">
          {qrCode ? (
            <img
              className="h-full w-full"
              src={qrCode}
              alt="Authenticator QR code"
            />
          ) : (
            <div className="h-full w-full border-2 border-[#A3ABB6] border-dashed flex items-center justify-center rounded-sm text-[#4B5563]">
              QR code unavailable
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2.5 ">
        <span className="text-[14px] underline-[1.5] text-[#C9CFD6] m-auto">
          Scan this QR code with the app. Can't scan it? Enter this key instead:
        </span>
        <div className="flex item-center gap-2 min-w-0">
          <span className=" min-w-0  break-all py-2 px-3 border border-[#343A42] rounded-md bg-[#0F1114] text-[16px] tracking-[0.08em] text-[#E7EAEE]">
            {manualEntryKey ?? "••••••••"}
          </span>
          <button
            className="flex-1 text-[#9DB8F5] text-[16px] font-medium border rounded-md px-3 py-2
           cursor-pointer hover:bg-[#22304F] active:scale-95 transition
           disabled:opacity-50 disabled:cursor-not-allowed"
            type="button"
            onClick={copySetupKey}
            disabled={!qrCode}
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
