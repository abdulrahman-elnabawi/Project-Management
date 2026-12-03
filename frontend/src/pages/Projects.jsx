
import React,{ useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout.jsx";
import api from "../axios.js";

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

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Project</h1>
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
                  <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition">
                    View
                  </button>
                  <button className="px-3 py-1 bg-yellow-400 text-white text-sm rounded hover:bg-yellow-500 transition">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition">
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
