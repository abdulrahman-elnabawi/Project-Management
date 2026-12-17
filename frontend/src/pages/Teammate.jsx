
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import api from "../axios.js";
import toast from "react-hot-toast";

function Teammate() {
  const [projectCode, setProjectCode] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleJoinProject = async (e) => {
    e.preventDefault();

    if (!projectCode.trim()) {
      toast.error("Please enter the project invitation code.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await api.post(
        "/project/join",
        {
          project_code: projectCode.trim().toUpperCase(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("You joined the project successfully!");

      navigate(`/ProjectDetails/${response.data.project.id}`);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not join this project."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-gray-800/60 border border-gray-700 rounded-2xl p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-white mb-2">
            Join a Project
          </h1>

          <p className="text-gray-400 mb-6">
            Enter the invitation code shared by your project leader.
          </p>

          <form onSubmit={handleJoinProject}>
            <label className="block text-gray-300 text-sm mb-2">
              Project Invitation Code
            </label>

            <input
              type="text"
              value={projectCode}
              onChange={(e) => setProjectCode(e.target.value)}
              placeholder="PRJ-XXXXXXXX"
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500 mb-5"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
            >
              {loading ? "Joining..." : "Join Project"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Teammate;
