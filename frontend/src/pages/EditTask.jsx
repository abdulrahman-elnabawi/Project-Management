import { useState,useEffect } from "react";
import api from "../axios.js";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import toast from "react-hot-toast";

export default function EditTask() {
      const { id } = useParams();
    const [Projects, setProject] = useState([]);
    const [ProjectId, setProjectId] = useState("");
    const [status,setStatus] = useState("");
  const [title,setTitle] = useState("");
    const [description,setDescription] = useState("");
    const [due_date,setDueDate] = useState("");
    const[loading,setLoading] = useState(false);
    const navigate  = useNavigate(); 



    useEffect(() => {
        const fetchProject = async () => {
            try {
                const token = localStorage.getItem("token");       
                const response = await api.get('/project',{headers: {Authorization: `Bearer ${token}`,},}); 
                setProject(response.data);
                 const taskResponse = await api.get(`/task/${id}`,{headers: {Authorization: `Bearer ${token},`},});
                 setTitle(taskResponse.data.title);
                 setDescription(taskResponse.data.description);
                 setDueDate(taskResponse.data.due_date);
                 setProjectId(taskResponse.data.project_id);
                 setStatus(taskResponse.data.status);
            } catch (error) {
                console.error("Error fetching Task:", error);
                toast.error("Error fetching Task. Please try again.");
            } 
        };
 
        fetchProject();
    }, [id]);


const handlesubmit = async (e)=>{
    e.preventDefault();
    setLoading(true);
    try {
        const token = localStorage.getItem("token");
        const response = await api.put(`/task/${id}`,{
            project_id : ProjectId,
            title : title,
            description : description,
            due_date : due_date,
            status : status
        },{
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        toast.success("Task Updated successfully!");
       
       navigate("/Tasks"); 
        
      
    } catch (error) {
        console.error("Error updating task:", error);
       toast.error("Error updating task. Please try again.");
       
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
             Edit Task
          </h2>

          <form className="space-y-4 w-full max-w-lg" onSubmit={handlesubmit}>

              {/* Project */}
              
            <div>
              <label className="block text-sm font-medium text-gray-700">
              select Project 
              </label>
            <select
                value={ProjectId}
                onChange={(e)=>setProjectId(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 p-2"
                required
              >
                <option value="">--Select a project--</option>
                {/* Add your project options here */}
                  {Projects.map((Project) => (
                    <option key={Project.id} value={Project.id}>
                      {Project.name}
                    </option>
                  ))}
              </select>
            </div>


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
                value={due_date}
                onChange={(e)=>setDueDate(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 p-2"
                required
              />
            </div>

            {/* status */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Status
              </label>
              <select
                value={status}
                onChange={(e)=>setStatus(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 p-2"
                required
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md shadow hover:bg-blue-700 transition"
              >
                {loading ? "Saving..." : "Save Task"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
