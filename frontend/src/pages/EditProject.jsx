import { useState,useEffect } from "react";
import api from "../axios.js";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import toast from "react-hot-toast";

export default function EditProject() {
    const { id } = useParams();
  const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [dueDate,setDueDate] = useState("");
    const[loading,setLoading] = useState(false);
    const navigate  = useNavigate(); 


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
                setTitle(projectData.name);
                setDescription(projectData.description);
                setDueDate(projectData.due_date);
        }
        catch (error) {
            console.error("Error fetching project:", error);
            toast.error("Error fetching project. Please try again.");
        }
        
    };
    fetchProject();
}, [id]);




const handleupdate = async (e)=>{
    e.preventDefault();
    setLoading(true);
    try {
        const token = localStorage.getItem("token");
        const response = await api.put(`/project/${id}`, {
            name : title,
            description : description,
            due_date : dueDate
        }, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        toast.success("Project updated successfully!");
       
       navigate("/Projects"); 
        
    } catch (error) {
        console.error("Error updating project:", error);
       toast.error("Error updating project. Please try again.");
    }
    finally {
        setLoading(false);
    }



};

  return (
    <DashboardLayout>
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="w-full bg-white shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Update The Project
          </h2>

          <form className="space-y-4 w-full max-w-lg" onSubmit={handleupdate}>
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                placeholder="Enter project title"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 p-2"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                placeholder="Enter project description"
                rows="4"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 p-2"
                required
              ></textarea>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e)=>setDueDate(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 p-2"
                required
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md shadow hover:bg-blue-700 transition"
              >
                {loading ? "Updating..." : "Update Project"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
