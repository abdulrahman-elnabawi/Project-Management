
import React,{ useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import api from "../axios.js";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";


export default function Projects() {
    const [Project, setProject] = useState([]);
    const [loading, setLoading] = useState(true);
  

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const token = localStorage.getItem("token");       
                const response = await api.get('/project',{headers: {Authorization: `Bearer ${token}`,},}); 
                setProject(response.data);
            } catch (error) {
                console.error("Error fetching Project:", error);
            } finally { 
                setLoading(false);

            }
        };
 
        fetchProject();
    }, []);
    // Delete Project
  const handleDelete = async (id) => {
    toast.custom((t) => (
        <div className="w-96 rounded-xl bg-white p-5 shadow-2xl border">
            <h3 className="text-lg font-semibold text-gray-800">
                Delete Task?
            </h3>

            <p className="mt-2 text-sm text-gray-600">
                Are you sure you want to delete this task?
            </p>

            <div className="mt-5 flex justify-end gap-3">
                <button
                    onClick={() => toast.dismiss(t.id)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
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

                            setTasks(
                                Tasks.filter((task) => task.id !== id)
                            );

                            toast.success("Task deleted successfully! 🎉");
                        } catch (error) {
                            console.error("Error deleting task:", error);
                            toast.error("Error deleting task. Please try again.");
                        }
                    }}
                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                >
                    Delete
                </button>
            </div>
        </div>
    ));
};


  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Project</h1>
        <div className="flex justify-end mb-6">
  <Link
    to="/Projects/Add"
    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5"
  >
    Add New Project
    <span>+</span>
  </Link>
</div>
       { loading ?   (<p className="text-gray-600">Loading Project...</p>) : 
        Project.length === 0 ? (
          <p className="text-gray-600">No Project found.</p>
        ) :(    <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">

            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
                {Project.map((Project) => (
                  <tr key={Project.id} className="hover:bg-gray-50">
                    <td  className="px-6 py-4 whitespace-nowrap">{Project.id}</td>
                    <td  className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                      {Project.name}
                    </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                  {Project.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                  {Project.due_date} 
                </td>
                <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                  <Link to={`/ProjectDetails/${Project.id}`} className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition">
                    View
                  </Link>
                  <Link to={`/Projects/Edit/${Project.id}`} className="px-3 py-1 bg-yellow-400 text-white text-sm rounded hover:bg-yellow-500 transition">
                    Edit
                  </Link>
                  <button onClick={()=>handleDelete(Project.id)} className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition">
                    Delete
                  </button>
                </td>
              </tr>

                ))}
            </tbody>
          </table>
        </div>)
         
        }
      </div>
    </DashboardLayout>
  );
}
