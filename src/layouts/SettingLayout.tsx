import { Outlet } from "react-router-dom";
import { SettingHeader } from "../components/Settings/SettingsHeader";
import { SettingSidebar } from "../components/Settings/SettingsSidebar";

export const SettingLayout = () => {
  return (
    <>
      <section className="flex flex-col gap-6 p-6">
        <SettingHeader />
        <div
          className="grid grid-cols-1 gap-5
          lg:grid-cols-[180px_minmax(0,1fr)]
          xl:grid-cols-[180px_minmax(0,1fr)_300px]
          items-start"
        >
          <SettingSidebar />
          <main>
            <Outlet />
          </main>
        </div>
      </section>
    </>
  );
};
