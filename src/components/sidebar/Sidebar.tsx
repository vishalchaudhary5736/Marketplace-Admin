import { NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { navItems } from "./navItems";
import { useLogoutMutation } from "../../services/authApi";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { removeCredentials } from "../../app/authSlice";

// mock for now — replaced by an API call later
const badgeCounts = { dispatch: 7, vendors: 12, messages: 4, products: 5 };

export const Sidebar = () => {
  const [logout, { isLoading }] = useLogoutMutation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const apiResponse = await logout().unwrap();
      dispatch(removeCredentials());
      toast.success(apiResponse.message);
    } catch (error: any) {
      console.log("Logout Error=>", error);
      toast.error(error.data.message);
    }
  };

  return (
    <aside className="flex w-56  flex-col border-r border-line bg-sidebar p-3">
      <div className="mb-4 flex items-center gap-2 px-2 py-1">
        <ShieldCheck size={16} />
        <span className="text-sm font-semibold">Marketplace</span>
        <span className="ml-auto text-[10px] tracking-wider text-muted">
          ADMIN
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto">
        {navItems.map(({ label, path, badgeKey }) => {
          const count = badgeKey ? badgeCounts[badgeKey] : 0;
          return (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center rounded-md px-2 py-1.5 text-xs transition-colors ${
                  isActive
                    ? "bg-card-hover text-fg"
                    : "text-muted hover:bg-card hover:text-fg"
                }`
              }
            >
              {label}
              {count > 0 && (
                <span className="ml-auto grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] text-white">
                  {count}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-line p-2">
        <div className="grid h-7 w-7 place-items-center rounded-full bg-accent-soft text-[10px]">
          AD
        </div>
        <div className="text-xs">
          <p>Admin</p>
          <button
            type="submit"
            className="text-muted underline cursor-pointer "
            onClick={handleLogout}
          >
            {isLoading ? " Sign out..." : " Sign out"}
          </button>{" "}
          {/* hook up your logout */}
        </div>
      </div>
    </aside>
  );
};
