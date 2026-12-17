
import { useState } from "react";
import api from "../axios.js";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import toast from "react-hot-toast";
import {
  FiFolderPlus,
  FiFileText,
  FiCalendar,
  FiArrowRight,
  FiCopy,
  FiCheckCircle,
} from "react-icons/fi";

export default function AddProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);

  const [projectCode, setProjectCode] = useState("");
  const [created, setCreated] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await api.post(
        "/project",
        {
          name: title,
          description: description,
          due_date: dueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const code = response.data.project_code;

      if (!code) {
        toast.error("Project created, but no project code was returned.");
        return;
      }

      setProjectCode(code);
      setCreated(true);

      toast.success("Project created successfully!");

    } catch (error) {
      console.error("Error adding project:", error);

      toast.error(
        error.response?.data?.message ||
        "Error adding project. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(projectCode);
      toast.success("Project code copied!");
    } catch {
      toast.error("Could not copy project code.");
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-[#101827] via-[#172b46] to-[#203b5e] -m-5 md:-m-8 p-5 md:p-8">

        <div className="max-w-4xl mx-auto mb-8">
          <p className="text-blue-300 text-sm font-semibold tracking-widest mb-2">
            PROJECT MANAGEMENT
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Create New Project
          </h1>

          <p className="text-slate-400 mt-3">
            Bring your ideas to life. Start by filling in your project details.
          </p>
        </div>

        {!created ? (
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-6 md:p-10">

            <div className="flex items-center gap-4 mb-9 pb-6 border-b border-white/10">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-300">
                <FiFolderPlus size={30} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  Project Information
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Fill in the details below to create your project.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
                  <FiFileText className="text-blue-400" />
                  Project Title
                </label>

                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your project title..."
                  className="w-full h-14 px-5 rounded-xl bg-[#20344d]/80 border border-white/10 text-white placeholder-slate-500 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
                  <FiFileText className="text-blue-400" />
                  Project Description
                </label>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your project and its goals..."
                  rows={5}
                  className="w-full p-5 rounded-xl resize-none bg-[#20344d]/80 border border-white/10 text-white placeholder-slate-500 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-3">
                  <FiCalendar className="text-blue-400" />
                  Due Date
                </label>

                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full h-14 px-5 rounded-xl bg-[#20344d]/80 border border-white/10 text-white outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition [color-scheme:dark]"
                  required
                />
              </div>

              <div className="pt-5 border-t border-white/10">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-14 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 text-white font-bold shadow-lg shadow-blue-900/30 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    "Creating Project..."
                  ) : (
                    <>
                      <FiFolderPlus size={20} />
                      Create Project
                      <FiArrowRight size={19} />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 md:p-12 text-center">

            <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-6">
              <FiCheckCircle size={42} />
            </div>

            <h2 className="text-3xl font-bold text-white mb-3">
              Project Created!
            </h2>

            <p className="text-slate-400 mb-8">
              Share this code with your teammates so they can join your project.
            </p>

            <div className="bg-[#101827]/80 border border-blue-400/30 rounded-2xl p-6 mb-6">
              <p className="text-blue-300 text-sm font-semibold mb-3">
                YOUR PROJECT CODE
              </p>

              <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-widest break-all">
                {projectCode}
              </h3>
            </div>

            <button
              onClick={handleCopy}
              className="w-full h-14 flex items-center justify-center gap-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition mb-4"
            >
              <FiCopy size={20} />
              Copy Project Code
            </button>

            <button
              onClick={() => navigate("/Projects")}
              className="w-full h-14 rounded-xl border border-white/10 text-slate-200 hover:bg-white/10 font-semibold transition"
            >
              Go to My Projects
            </button>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
