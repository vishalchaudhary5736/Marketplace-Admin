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
      </div>
    </header>
  );
}
