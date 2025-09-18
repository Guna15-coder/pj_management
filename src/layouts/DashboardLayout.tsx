import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { MdOutlineDashboard } from "react-icons/md";
import { FaUser, FaProjectDiagram, FaUserLock } from "react-icons/fa";

import { TbReportAnalytics } from "react-icons/tb";
import { SlCalender } from "react-icons/sl";
import { IoNotifications, IoSettings } from "react-icons/io5";
import { FaUserGroup } from "react-icons/fa6";
import { IoIosHelpCircle } from "react-icons/io";
import Navbar from "@/components/Navbar";


// Sidebar data
const sidebarList = [
  {
    id: 1,
    name: "Dashboard",
    icon: <MdOutlineDashboard />,
    roles: ["admin", "project_manager", "developer", "user"],
    path: "/dashboard"
  },
  {
    id: 9,
    name: "Users Management",
    icon: <FaUser />,
    roles: ["admin"],
    path: "/dashboard/user"
  },
  {
    id: 10,
    name: "Project Management",
    icon: <FaProjectDiagram />,
    roles: ["admin"],
    path: "/dashboard/project"
  },
  {
    id: 11,
    name: "Roles & Permissions",
    icon: <FaUserLock />,
    roles: ["admin"],
    path: "/dashboard/roles"
  },
  {
    id: 5,
    name: "Reports",
    icon: <TbReportAnalytics />,
    roles: ["admin", "project_manager"],
    path: "/dashboard/reports"
  },
  {
    id: 2,
    name: "My Projects",
    icon: <FaProjectDiagram />,
    roles: ["project_manager", "developer"],
    path: "/dashboard/my-project"
  },
  {
    id: 6,
    name: "Team Members",
    icon: <FaUserGroup />,
    roles: ["project_manager"],
    path: "/dashboard/team-members"
  },
  {
    id: 7,
    name: "Calendar",
    icon: <SlCalender />,
    roles: ["project_manager", "developer"],
    path: "/dashboard/calender"
  },
  {
    id: 12,
    name: "Notifications",
    icon: <IoNotifications />,
    roles: ["developer", "admin", "project_manager"],
    path: "/dashboard/notifications"
  }
];

const DashboardLayout = () => {
  // State to manage the active sidebar path, defaults to dashboard
  const [activePath, setActivePath] = useState("/dashboard");
  const role = "developer";

  return (
    <div className="flex font-nunito h-screen w-full bg-lightPurple font-sans text-gray-700">
      {/* Sidebar */}
      <aside className="w-64 bg-white flex flex-col justify-between shadow-lg overflow-hidden">
        <div className="p-4">
          {/* Logo / Title */}
          <div className="flex items-center gap-2 mb-8 px-2">
            <p className="text-2xl font-bold font-libre tracking-tight text-gray-800">Sundays.</p>
          </div>

          {/* Menu Section */}
          <div>
            <span className="text-xs text-gray-500 font-medium tracking-wider uppercase">Menu</span>
            <div className="mt-4 flex flex-col gap-1">
              {sidebarList
                .filter(item => item && item.roles.includes(role))
                .map((item) => (
                  <Link
                    to={item.path}
                    key={item.id}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer
                      ${activePath === item.path
                        ? "bg-lightPurple text-darkPurple font-semibold shadow-sm"
                        : "text-gray-600 hover:bg-gray-100"
                      }`}
                    onClick={() => setActivePath(item.path)}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all hover:bg-gray-100">
              <span className="text-lg"><IoSettings /></span>
              <span>Settings</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all hover:bg-gray-100">
              <span className="text-lg"><IoIosHelpCircle /></span>
              <span>Help & Support</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gray-100 overflow-auto">
        <Navbar />
        <div className="flex-1 p-8">
          <Outlet context={{ role }} />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;