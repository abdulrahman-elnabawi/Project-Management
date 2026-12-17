
import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useParams } from "react-router-dom";
import api from "../axios";
import toast from "react-hot-toast";
import {
  FiFolder,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiList,
  FiCopy,
  FiFileText,
  FiAlertCircle,
} from "react-icons/fi";

export default function ProjectDetails() {
  const { id } = useParams();
  const [projectDetails, setProjectDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjectDetails = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get(`/project/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProjectDetails(response.data);
      } catch (error) {
        console.error("Error fetching Project Details:", error);
        toast.error("Error fetching Project Details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjectDetails();
  }, [id]);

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
  const handleCopyCode = async () => {
  try {
    await navigator.clipboard.writeText(projectDetails.project_code);
    toast.success("Invitation code copied!");
  } catch (error) {
    toast.error("Could not copy the invitation code.");
  }
};

  if (loading) {
    return (
      <DashboardLayout>
        <div className="min-h-screen -m-5 md:-m-8 p-5 md:p-8 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554] flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading project details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!projectDetails) {
    return (
      <DashboardLayout>
        <div className="min-h-screen -m-5 md:-m-8 p-5 md:p-8 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554] flex items-center justify-center">
          <div className="text-center bg-white/[0.06] border border-white/10 rounded-3xl p-8">
            <FiAlertCircle className="text-red-400 text-4xl mx-auto mb-3" />
            <h2 className="text-xl font-semibold text-white">
              Project not found
            </h2>
            <p className="text-gray-400 mt-2">
              Unable to load this project's details.
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const tasks = projectDetails.tasks || [];

  return (
    <DashboardLayout>
      <div className="min-h-screen -m-5 md:-m-8 p-5 md:p-8 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554]">
        {/* Page Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center">
              <FiFolder className="text-blue-400 text-xl" />
            </div>

            <div>
              <p className="text-blue-400 text-sm font-medium">
                Project Overview
              </p>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Project Details
              </h1>
            </div>
          </div>

          <p className="text-gray-400 text-sm mt-3">
            View project information and track all related tasks.
          </p>
        </div>

        {/* Project Info */}
        <div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 mb-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <span className="text-sm text-blue-400 font-medium">
                  Project Information
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                {projectDetails.name || "Untitled Project"}
              </h2>

              <div className="flex items-start gap-3">
                <FiFileText className="text-gray-400 mt-1 shrink-0" />
                <p className="text-gray-400 leading-7">
                  {projectDetails.description || "No description available."}
                </p>
              </div>
            </div>

            <div className="bg-[#111c2e]/80 border border-white/10 rounded-2xl p-5 min-w-[180px]">
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                <FiCalendar className="text-blue-400" />
                Due Date
              </div>

              <p className="text-white font-semibold">
                {projectDetails.due_date || "Not specified"}
              </p>
            </div>
          </div>
        </div>
{/* Project Invitation Code */}
{projectDetails.is_leader && projectDetails.project_code && (
  <div className="bg-blue-500/10 border border-blue-400/20 rounded-2xl p-5 mb-8">
    <div className="flex items-center gap-2 text-blue-400 text-sm mb-3">
      <FiFolder />
      Project Invitation Code
    </div>

    <div className="flex items-center gap-3">
      <span className="text-white font-bold tracking-wider text-lg">
        {projectDetails.project_code}
      </span>

      <button
        onClick={handleCopyCode}
        className="p-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 transition"
        title="Copy invitation code"
      >
        <FiCopy />
      </button>
    </div>

    <p className="text-gray-400 text-xs mt-3">
      Share this code with teammates to let them join your project.
    </p>
  </div>
)}

        {/* Tasks Section */}
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FiList className="text-blue-400" />
              Project Tasks
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              All tasks assigned to this project.
            </p>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-4 py-2">
            <span className="text-blue-400 text-sm font-semibold">
              {tasks.length} {tasks.length === 1 ? "Task" : "Tasks"}
            </span>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="bg-white/[0.06] border border-white/10 rounded-3xl p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
              <FiList className="text-blue-400 text-3xl" />
            </div>

            <h3 className="text-white text-lg font-semibold mb-2">
              No Tasks Yet
            </h3>

            <p className="text-gray-400 text-sm">
              There are no tasks available for this project.
            </p>
          </div>
        ) : (
          <div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="min-w-[800px] w-full text-left">
                <thead className="bg-white/[0.04] border-b border-white/10">
                  <tr>
                    {[
                      "Task No.",
                      "Task Title",
                      "Description",
                      "Status",
                      "Due Date",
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
                        <span className="text-white font-medium">
                          {task.title}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-gray-400 text-sm max-w-xs">
                        <p className="line-clamp-2">
                          {task.description || "No description"}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                            task.status
                          )}`}
                        >
                          {task.status === "completed" ? (
                            <FiCheckCircle />
                          ) : task.status === "in_progress" ? (
                            <FiClock />
                          ) : (
                            <FiAlertCircle />
                          )}

                          {getStatusLabel(task.status)}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-gray-400 text-sm">
                        <div className="flex items-center gap-2">
                          <FiCalendar className="text-blue-400" />
                          {task.due_date || "Not specified"}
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
