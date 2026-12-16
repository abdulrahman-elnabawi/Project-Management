
import { useState, useEffect } from "react";
import api from "../axios.js";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import toast from "react-hot-toast";
import {
  FiEdit3,
  FiFolder,
  FiFileText,
  FiCalendar,
  FiArrowRight,
} from "react-icons/fi";

export default function EditProject() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get(`/project/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const projectData = response.data;

        setTitle(projectData.name || "");
        setDescription(projectData.description || "");
        setDueDate(projectData.due_date || "");
      } catch (error) {
        console.error("Error fetching project:", error);
        toast.error("Error fetching project. Please try again.");
      } finally {
        setFetching(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleupdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/project/${id}`,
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

      toast.success("Project updated successfully!");
      navigate("/Projects");
    } catch (error) {
      console.error("Error updating project:", error);
      toast.error(
        error.response?.data?.message ||
          "Error updating project. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#111c2e]/80 px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20";

  const labelStyle = "block text-sm font-medium text-gray-300";

  return (
    <DashboardLayout>
      <div className="min-h-screen -m-5 md:-m-8 p-5 md:p-8 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554]">
        <div className="mx-auto max-w-4xl">

          {/* Header */}
          <div className="mb-8">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10">
              <FiEdit3 className="text-3xl text-blue-400" />
            </div>

            <h1 className="text-3xl font-bold text-white">
              Edit Project
            </h1>

            <p className="mt-2 text-gray-400">
              Update your project details and keep everything organized.
            </p>
          </div>

          {/* Form Card */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-9">

            <div className="mb-8 border-b border-white/10 pb-5">
              <h2 className="text-xl font-semibold text-white">
                Project Information
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Make the changes you need below.
              </p>
            </div>

            {fetching ? (
              <div className="py-12 text-center text-gray-400">
                Loading project details...
              </div>
            ) : (
              <form onSubmit={handleupdate} className="space-y-6">

                {/* Title */}
                <div>
                  <label className={labelStyle}>
                    <span className="mb-2 flex items-center gap-2">
                      <FiFolder className="text-blue-400" />
                      Project Title
                    </span>
                  </label>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter project title"
                    className={inputStyle}
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <label className={labelStyle}>
                    <span className="mb-2 flex items-center gap-2">
                      <FiFileText className="text-blue-400" />
                      Description
                    </span>
                  </label>

                  <textarea
                    placeholder="Enter project description"
                    rows="4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`${inputStyle} resize-none`}
                    required
                  />
                </div>

                {/* Due Date */}
                <div>
                  <label className={labelStyle}>
                    <span className="mb-2 flex items-center gap-2">
                      <FiCalendar className="text-blue-400" />
                      Due Date
                    </span>
                  </label>

                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className={inputStyle}
                    required
                  />
                </div>

                {/* Submit */}
                <div className="border-t border-white/10 pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Updating Project..." : "Update Project"}

                    {!loading && (
                      <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                    )}
                  </button>
                </div>

              </form>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
