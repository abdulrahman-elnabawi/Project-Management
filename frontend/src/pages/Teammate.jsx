
import React, { useState } from "react";
import "../styles/Teammate.css";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

function Teammate() {
  const [projectName, setProjectName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!projectName.trim() || !projectId.trim() || !projectLink.trim()) {
      toast.alert("Please fill in all fields");
      return;
    }

    console.log({
      projectName,
      projectId,
      projectLink,
    });

    toast.success("Project information submitted successfully!");
  };

  return (


 <div className="teammate-page">



      <nav className="top-nav">
        <h1 className="brand"><button
  type="button"
  onClick={() => navigate(-1)}
  className="inline-flex items-center gap-2 mb-3 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-300 hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
>
  <FiArrowLeft />
  Back
</button></h1>
        <div className="role-label">
          <span className="status-dot"></span>
          TEAMMATE
        </div>
      </nav>

      <main className="join-container">
        <div className="join-card">
          <div className="card-icon">👥</div>

          <h1>Join a Project</h1>
          <p className="subtitle">
            Enter your project details to get started
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Project Name</label>
              <input
                type="text"
                placeholder="Enter project name..."
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Project ID</label>
              <input
                type="text"
                placeholder="Enter project ID..."
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Project Link</label>
              <input
                type="url"
                placeholder="Paste project link..."
                value={projectLink}
                onChange={(e) => setProjectLink(e.target.value)}
              />
            </div>

            <button type="submit" className="join-btn">
              Join Project <span>→</span>
            </button>
          </form>

          <p className="card-footer">
            Make collaboration happen.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Teammate;
