import { NavLink } from "react-router-dom";
import { SETTINGS_MENU } from "../../constants/customerFilters";

export function SettingSidebar() {
  return (
    <nav className="flex flex-col gap-1">
      {SETTINGS_MENU.map(
        (item: {
          label: string;
          path: string;
          header: { title: string; subtitle: string };
        }) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `text-[14px] text-[#A3ABB6] px-3 py-2 rounded-lg ${isActive ? "bg-[#272b32] text-white font-medium" : "text-gray-400 hover:bg-[#22252b] hover:text-white"}`
            }
          >
            {item.label}
          </NavLink>
        ),
      )}
    </nav>
  );
}
