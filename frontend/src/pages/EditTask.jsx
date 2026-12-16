
import { useState, useEffect } from "react";
import api from "../axios.js";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import toast from "react-hot-toast";
import {
  FiEdit3,
  FiFolder,
  FiCheckSquare,
  FiFileText,
  FiCalendar,
  FiActivity,
  FiArrowRight,
} from "react-icons/fi";

export default function EditTask() {
  const { id } = useParams();

  const [Projects, setProject] = useState([]);
  const [ProjectId, setProjectId] = useState("");
  const [status, setStatus] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [due_date, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTaskAndProjects = async () => {
      try {
        const token = localStorage.getItem("token");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const projectResponse = await api.get("/project", config);
        setProject(projectResponse.data);

        const taskResponse = await api.get(`/task/${id}`, config);

        setTitle(taskResponse.data.title || "");
        setDescription(taskResponse.data.description || "");
        setDueDate(taskResponse.data.due_date || "");
        setProjectId(String(taskResponse.data.project_id || ""));
        setStatus(taskResponse.data.status || "pending");
      } catch (error) {
        console.error("Error fetching Task:", error);
        toast.error("Error fetching Task. Please try again.");
      } finally {
        setFetching(false);
      }
    };

    fetchTaskAndProjects();
  }, [id]);

  const handlesubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/task/${id}`,
        {
          project_id: ProjectId,
          title: title,
          description: description,
          due_date: due_date,
          status: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Task Updated successfully!");
      navigate("/Tasks");
    } catch (error) {
      console.error("Error updating task:", error);
      toast.error(
        error.response?.data?.message ||
          "Error updating task. Please try again."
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
              Edit Task
            </h1>

            <p className="mt-2 text-gray-400">
              Update your task details and manage its progress.
            </p>
          </div>

          {/* Form Card */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-9">

            <div className="mb-8 border-b border-white/10 pb-5">
              <h2 className="text-xl font-semibold text-white">
                Task Information
              </h2>
              <p className="mt-1 text-sm text-gray-400">
                Edit the information below to update your task.
              </p>
            </div>

            {fetching ? (
              <div className="py-12 text-center text-gray-400">
                Loading task details...
              </div>
            ) : (
              <form onSubmit={handlesubmit} className="space-y-6">

                {/* Project */}
                <div>
                  <label className={labelStyle}>
                    <span className="mb-2 flex items-center gap-2">
                      <FiFolder className="text-blue-400" />
                      Select Project
                    </span>
                  </label>

                  <select
                    value={ProjectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className={inputStyle}
                    required
                  >
                    <option value="" className="bg-[#111c2e]">
                      -- Select a project --
                    </option>

                    {Projects.map((Project) => (
                      <option
                        key={Project.id}
                        value={Project.id}
                        className="bg-[#111c2e]"
                      >
                        {Project.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Title */}
                <div>
                  <label className={labelStyle}>
                    <span className="mb-2 flex items-center gap-2">
                      <FiCheckSquare className="text-blue-400" />
                      Task Title
                    </span>
                  </label>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter task title"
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
                    placeholder="Describe your task..."
                    rows="4"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className={`${inputStyle} resize-none`}
                    required
                  />
                </div>

                {/* Date and Status */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                  <div>
                    <label className={labelStyle}>
                      <span className="mb-2 flex items-center gap-2">
                        <FiCalendar className="text-blue-400" />
                        Due Date
                      </span>
                    </label>

                    <input
                      type="date"
                      value={due_date}
                      onChange={(e) => setDueDate(e.target.value)}
                      className={inputStyle}
                      required
                    />
                  </div>

                  <div>
                    <label className={labelStyle}>
                      <span className="mb-2 flex items-center gap-2">
                        <FiActivity className="text-blue-400" />
                        Task Status
                      </span>
                    </label>

                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className={inputStyle}
                      required
                    >
                      <option value="pending" className="bg-[#111c2e]">
                        Pending
                      </option>
                      <option value="in_progress" className="bg-[#111c2e]">
                        In Progress
                      </option>
                      <option value="completed" className="bg-[#111c2e]">
                        Completed
                      </option>
                    </select>
                  </div>

                </div>

                {/* Submit */}
                <div className="border-t border-white/10 pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 hover:shadow-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Saving Changes..." : "Update Task"}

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
