
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import {
  FiHome,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiChevronDown,
  FiUsers,
  FiArrowRight,
} from "react-icons/fi";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userName, setUserName] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/Login");
      return;
    }

    try {
      const parsedUser = JSON.parse(user);
      setUserName(parsedUser.name || "User");
    } catch (error) {
      console.error("Invalid user data:", error);
      localStorage.removeItem("user");
      navigate("/Login");
      return;
    }

    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/Login");
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/Dashboard",
      icon: <FiHome size={20} />,
    },
    {
      name: "Projects",
      path: "/Projects",
      icon: <FiUser size={20} />,
    },
    {
      name: "Tasks",
      path: "/Tasks",
      icon: <FiSettings size={20} />,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#101827] text-white">

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-[#111e31] border-r border-white/10
        flex flex-col transition-all duration-300 shrink-0`}
      >

        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b border-white/10">
          <h1 className="text-2xl font-extrabold tracking-tight">
            {sidebarOpen ? (
              <>
                Project<span className="text-blue-400">Management</span>
              </>
            ) : (
              <span className="text-blue-400">PM</span>
            )}
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-8 space-y-3">

          {sidebarOpen && (
            <p className="text-xs text-slate-500 font-bold tracking-widest px-3 mb-5">
              MAIN MENU
            </p>
          )}

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 rounded-xl
                transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-500/20 text-blue-300 border border-blue-400/20 shadow-lg shadow-blue-900/10"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.icon}

              {sidebarOpen && (
                <span className="font-medium text-sm">
                  {item.name}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-4 py-3
            text-slate-400 hover:text-red-400 hover:bg-red-500/10
            rounded-xl transition-all"
          >
            <FiLogOut size={20} />

            {sidebarOpen && (
              <span className="text-sm font-medium">Logout</span>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Topbar */}
        <header className="h-20 px-5 md:px-8 flex items-center justify-between
        bg-[#16263c] border-b border-white/10 sticky top-0 z-20">

          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-300 hover:text-blue-400 transition"
            >
              <FiMenu size={25} />
            </button>

            <h2 className="hidden sm:block text-lg font-semibold text-white">
              Project Management
            </h2>
          </div>

          {/* User Profile */}
          <div className="relative">

            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-3 hover:bg-white/5
              p-2 rounded-xl transition"
            >
              <img
                src="https://i.pravatar.cc/100"
                alt="User Avatar"
                className="w-10 h-10 rounded-full border-2 border-blue-400"
              />

              <div className="hidden md:block text-left">
                <p className="text-xs text-slate-400">Welcome back,</p>
                <p className="text-sm font-semibold text-white">
                  {userName}
                </p>
              </div>

              <FiChevronDown
                className={`text-slate-400 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-3 w-48
              bg-[#1c2d44] border border-white/10 rounded-xl
              shadow-2xl overflow-hidden z-50">

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3
                  text-sm text-slate-300 hover:text-red-400
                  hover:bg-white/5 transition"
                >
                  <FiLogOut />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

      
        {/* Page Content */}
        <main className="flex-1 min-w-0 p-5 md:p-8 bg-[#101827]">
          {children}
        </main>

      </div>
    </div>
  );
}
