
import { useState } from "react";
import { Sidebar } from "./components/SideBar";
import SettingHeader from "./components/settings/SettingHeader";
import { useAuth } from "./components/AuthContext";

export default function SettingPage() {

  const [active, setActive] = useState<string>("Settings");
  const { user, apiFetch, isInitializing, statusCode } = useAuth();

  return (
    <div className="flex min-h-screen bg-[#fffdfd] font-sans text-ink">
      <Sidebar active={active} onChange={setActive} />
      <div className="min-w-0 flex-1 px-4 py-5.5 lg:px-7">
        <SettingHeader name={user?.user_name || ""} />
      </div>
    </div>
  )
}
