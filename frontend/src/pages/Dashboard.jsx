
import { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { FiShoppingCart, FiUsers, FiArrowRight } from "react-icons/fi";
import { GoProject } from "react-icons/go";
import { Link, useNavigate } from "react-router-dom";
import api from "../axios";

export default function Dashboard() {
  const [stats, setStats] = useState({
    projects_Count: 0,
    tasks_Count: 0,
  });

  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/dashboard_stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(response.data);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        navigate("/Login");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [navigate]);

  return (
    <DashboardLayout>
      <div className="min-h-screen -m-4 sm:-m-6 p-5 sm:p-8 bg-gradient-to-br from-[#101827] via-[#172b46] to-[#203b5e]">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
          <div>
            <p className="text-blue-300 text-sm font-semibold mb-2">
              PROJECT MANAGEMENT
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Dashboard Overview
            </h1>

            <p className="text-slate-400 mt-2">
              Welcome back! Here's what's happening with your projects.
            </p>
          </div>
        </div>

       

        {/* Statistics */}
        {loading ? (
          <div className="text-center text-blue-200 py-16">
            <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            Loading dashboard...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Projects Card */}
            <div className="group bg-white/10 backdrop-blur-xl border border-white/10
            rounded-2xl p-7 shadow-xl hover:bg-white/15 hover:-translate-y-2
            transition-all duration-300">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-300 text-sm font-medium">
                    Total Projects
                  </p>

                  <h2 className="text-4xl font-bold text-white mt-3">
                    {stats.projects_Count}
                  </h2>

                  <Link to="/projects" className="text-blue-300 text-sm mt-3">
                    Projects in your workspace
                  </Link>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-blue-500/20
                text-blue-300 flex items-center justify-center
                group-hover:scale-110 transition-transform">
                  <GoProject size={32} />
                </div>
              </div>
            </div>

            {/* Tasks Card */}
            <div className="group bg-white/10 backdrop-blur-xl border border-white/10
            rounded-2xl p-7 shadow-xl hover:bg-white/15 hover:-translate-y-2
            transition-all duration-300">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-300 text-sm font-medium">
                    Total Tasks
                  </p>

                  <h2 className="text-4xl font-bold text-white mt-3">
                    {stats.tasks_Count}
                  </h2>

                  <Link to="/tasks" className="text-green-300 text-sm mt-3">
                    Tasks in your workspace
                  </Link>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-green-500/20
                text-green-300 flex items-center justify-center
                group-hover:scale-110 transition-transform">
                  <FiShoppingCart size={30} />
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
