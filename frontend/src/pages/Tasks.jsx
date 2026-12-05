import { useState, useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import api from "../axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";


export default function Tasks() {

        const [Tasks, setTasks] = useState([]);
        const [loading, setLoading] = useState(true);
      
    
    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const token = localStorage.getItem("token");       
                const response = await api.get('/task',{headers : {Authorization: `Bearer ${token}`,},}); 
                setTasks(response.data);
            } catch (error) {
                console.error("Error fetching Tasks:", error);
            } finally { 
                setLoading(false);

            }
        };
 
        fetchTasks();
    }, []);



// Delete Task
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
        <h1 className="text-2xl font-semibold text-gray-800 mb-6">Tasks</h1>

        <div className="flex justify-end mb-6">
          <Link
            to="/Tasks/Add"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5"
          >
            Add New Task
            <span>+</span>
          </Link>
        </div>


           { loading ?   (<p className="text-gray-600">Loading Tasks...</p>) : 
        Tasks.length === 0 ? (
          <p className="text-gray-600">No Tasks found.</p>
        ) :( 
             <div className="overflow-x-auto bg-white shadow-md rounded-lg">
                
       
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Task ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Project Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Task Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Due Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
                     {Tasks.map((Task) => (
              <tr key={Task.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">{Task.id}</td>
                <td className="px-6 py-4 whitespace-nowrap">{Task.project.name}</td>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                  {Task.title}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                  {Task.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                  {Task.due_date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                  {Task.status}
                </td>
                <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                  <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition">
                    View
                  </button>
                  <button className="px-3 py-1 bg-yellow-400 text-white text-sm rounded hover:bg-yellow-500 transition">
                 <Link to={`/Tasks/Edit/${Task.id}`} className="px-3 py-1 bg-yellow-400 text-white text-sm rounded hover:bg-yellow-500 transition">
                                     Edit
                 </Link>
                  </button>
                  <button onClick={()=>handleDelete(Task.id)} className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition">
                    Delete
                  </button>
                </td>
              </tr>
               ))}
            </tbody>
          </table>
        </div>
    )}

       
      </div>
    </DashboardLayout>
  );
}
