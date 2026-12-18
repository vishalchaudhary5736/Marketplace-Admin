import { Outlet } from "react-router-dom";
import { Sidebar } from "../components/sidebar/Sidebar";
// import { SideBarPage } from "../pages/SidebarPage";

export const AdminLayout = () => {
  return (
    <>
      <div className="flex h-screen gap-2">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </>
  );
};
