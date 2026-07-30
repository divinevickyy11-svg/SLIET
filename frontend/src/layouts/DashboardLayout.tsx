import { ReactNode } from "react";
import { NavLink } from "react-router-dom";

import {
  FaBars,
  FaBell,
  FaHome,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaClipboardList,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

interface DashboardLayoutProps {
  children: ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Students",
      path: "/students",
      icon: <FaUserGraduate />,
    },
    {
      name: "Trainers",
      path: "/trainers",
      icon: <FaChalkboardTeacher />,
    },
    {
      name: "Courses",
      path: "/courses",
      icon: <FaBook />,
    },
    {
      name: "IELTS Tests",
      path: "/tests",
      icon: <FaClipboardList />,
    },
    {
      name: "Results",
      path: "/results",
      icon: <FaChartBar />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <FaCog />,
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      {/* Sidebar */}
      <aside className="flex w-72 flex-col border-r border-slate-800 bg-slate-900">
        <div className="border-b border-slate-800 p-6">
          <h1 className="text-3xl font-bold text-yellow-400">
            SLIET
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            IELTS Management System
          </p>
        </div>

        <nav className="flex-1 px-4 py-6">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-yellow-500 font-semibold text-black"
                    : "text-slate-300 hover:bg-slate-800"
                }`
              }
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-4">
          <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 py-3 font-semibold transition hover:bg-red-700">
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-8">
          <div className="flex items-center gap-4">
            <button className="text-xl text-slate-400 hover:text-white">
              <FaBars />
            </button>

            <h2 className="text-2xl font-bold">
              Admin Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-xl text-slate-300 hover:text-yellow-400">
              <FaBell />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500"></span>
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 font-bold text-black">
                A
              </div>

              <div>
                <h4 className="font-semibold">
                  Admin
                </h4>

                <p className="text-xs text-slate-400">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 bg-slate-950 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;