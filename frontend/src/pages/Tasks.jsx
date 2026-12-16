
import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiCheckSquare,
  FiPlus,
  FiEye,
  FiEdit2,
  FiTrash2,
  FiCalendar,
  FiFolder,
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/task", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTasks(response.data);
      } catch (error) {
        console.error("Error fetching Tasks:", error);
        toast.error("Error fetching tasks. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Status Style
  const getStatusStyle = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
      case "in_progress":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "completed":
        return "bg-green-500/10 text-green-400 border-green-500/20";
      default:
        return "bg-gray-500/10 text-gray-400 border-gray-500/20";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "pending":
        return "Pending";
      case "in_progress":
        return "In Progress";
      case "completed":
        return "Completed";
      default:
        return "Unknown";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <FiAlertCircle />;
      case "in_progress":
        return <FiClock />;
      case "completed":
        return <FiCheckCircle />;
      default:
        return <FiAlertCircle />;
    }
  };

  // Delete Task
  const handleDelete = (id) => {
    toast.custom((t) => (
      <div className="w-[340px] max-w-[90vw] rounded-2xl bg-[#172338] border border-white/10 p-5 shadow-2xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
            <FiAlertCircle className="text-red-400 text-xl" />
          </div>

          <h3 className="text-lg font-semibold text-white">
            Delete Task?
          </h3>
        </div>

        <p className="text-sm text-gray-400 leading-6">
          Are you sure you want to delete this task? This action cannot be undone.
        </p>

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300 hover:bg-white/5 transition"
          >
            Cancel
          </button>

          <button
            onClick={async () => {
              toast.dismiss(t.id);

              try {
                const token = localStorage.getItem("token");

                await api.delete(`/task/${id}`, {
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                });

                setTasks((prev) =>
                  prev.filter((task) => task.id !== id)
                );

                toast.success("Task deleted successfully!");
              } catch (error) {
                console.error("Error deleting task:", error);
                toast.error(
                  error.response?.data?.message ||
                    "Error deleting task. Please try again."
                );
              }
            }}
            className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    ));
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen -m-5 md:-m-8 p-5 md:p-8 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554]">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center">
                <FiCheckSquare className="text-blue-400 text-xl" />
              </div>

              <div>
                <p className="text-blue-400 text-sm font-medium">
                  Workspace
                </p>

                <h1 className="text-2xl md:text-3xl font-bold text-white">
                  My Tasks
                </h1>
              </div>
            </div>

            <p className="text-gray-400 text-sm mt-3">
              Organize your work and keep track of your tasks.
            </p>
          </div>

          <Link
            to="/Tasks/Add"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 hover:from-blue-500 hover:to-indigo-500 hover:-translate-y-0.5 transition-all duration-300"
          >
            <FiPlus className="text-lg" />
            Add New Task
          </Link>
        </div>

        {/* Tasks Count */}
        {!loading && (
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-xl bg-blue-500/10 border border-blue-500/20 px-4 py-2 text-sm text-blue-400 font-semibold">
              <FiCheckSquare />
              {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
            </span>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="bg-white/[0.06] border border-white/10 rounded-3xl p-12 text-center">
            <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          /* Empty State */
          <div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-3xl p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
              <FiCheckSquare className="text-blue-400 text-3xl" />
            </div>

            <h3 className="text-white text-xl font-semibold mb-2">
              No Tasks Found
            </h3>

            <p className="text-gray-400 text-sm mb-6">
              You haven't created any tasks yet. Add your first task to get started.
            </p>

            <Link
              to="/Tasks/Add"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:opacity-90 transition"
            >
              <FiPlus />
              Create Your First Task
            </Link>
          </div>
        ) : (
          /* Tasks Table */
          <div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="min-w-[1050px] w-full text-left">
                <thead className="bg-white/[0.04] border-b border-white/10">
                  <tr>
                    {[
                      "Task ID",
                      "Project",
                      "Task Name",
                      "Description",
                      "Due Date",
                      "Status",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        className="px-6 py-5 text-xs font-semibold text-gray-400 uppercase tracking-wider"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {tasks.map((task) => (
                    <tr
                      key={task.id}
                      className="hover:bg-white/[0.04] transition-colors"
                    >
                      <td className="px-6 py-5 text-gray-400 text-sm">
                        #{task.id}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2 text-gray-300 text-sm">
                          <FiFolder className="text-blue-400 shrink-0" />
                          {task.project?.name || "No Project"}
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span className="text-white font-medium">
                          {task.title}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-gray-400 text-sm max-w-xs">
                        <div className="flex items-center gap-2">
                          <FiFileText className="text-gray-500 shrink-0" />
                          <p className="line-clamp-2">
                            {task.description || "No description"}
                          </p>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-gray-400 text-sm">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="text-blue-400" />
                          {task.due_date || "Not specified"}
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                            task.status
                          )}`}
                        >
                          {getStatusIcon(task.status)}
                          {getStatusLabel(task.status)}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/ProjectDetails/${task.project_id}`}
                            title="View Project"
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition"
                          >
                            <FiEye />
                          </Link>

                          <Link
                            to={`/Tasks/Edit/${task.id}`}
                            title="Edit Task"
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500 hover:text-white transition"
                          >
                            <FiEdit2 />
                          </Link>

                          <button
                            onClick={() => handleDelete(task.id)}
                            title="Delete Task"
                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
