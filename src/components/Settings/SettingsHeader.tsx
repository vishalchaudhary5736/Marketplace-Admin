import { useLocation } from "react-router-dom";
import { SETTINGS_MENU } from "../../constants/customerFilters";

export function SettingHeader() {
  const location = useLocation();
  const normalizedPath = location.pathname.replace(/\/+$/, "");

  const data = SETTINGS_MENU.find((item) => item.path === normalizedPath);
  return (
    <header>
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-white">
            {data?.header.title}
          </h1>
          <p className="mt-1 text-sm text-gray-400">{data?.header.subtitle}</p>
        </div>
        <div className="flex gap-3  items-center">
          <button
            type="button"
            className="bg-transparent font-extralight text-[14px] text-[#E7EAEE] px-3.5 py-3 border border-[#2A2F36] rounded-lg"
          >
            Change history
          </button>
          <button
            type="button"
            form="settings-form"
            className="font-extralight text-[14px] text-[#E7EAEE] px-3.5 py-3 border border-[#2A2F36] rounded-lg bg-[#173F99] hover:bg-blue-700"
          >
            Save changes
          </button>
        </div>
      </div>
    </header>
  );
}
