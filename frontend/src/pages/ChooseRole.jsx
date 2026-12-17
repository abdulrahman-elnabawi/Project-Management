
import React from "react";
import { useNavigate } from "react-router-dom";
import { FiUsers, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { GoProject } from "react-icons/go";

function ChooseRole() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#101827] via-[#172b46] to-[#203b5e] flex items-center justify-center p-6">


    
      <div className="w-full max-w-4xl">
           
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 mb-3 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-gray-300 hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-300"
                  >
                    <FiArrowLeft />
                    Back
                  </button>
                

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Choose Your Role
          </h1>
          

          <p className="text-slate-400 text-lg">
            Select how you want to use PM
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Teammate */}
          <button
            onClick={() => navigate("/Projects/ChooseRole/Teammate")}
            className="group text-left bg-white/10 backdrop-blur-xl
            border border-white/10 rounded-3xl p-9
            hover:bg-blue-500/15 hover:border-blue-400/50
            hover:-translate-y-2 transition-all duration-300
            shadow-xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-500/20
            flex items-center justify-center text-blue-300 mb-7
            group-hover:scale-110 transition-transform">
              <FiUsers size={34} />
            </div>

            <h2 className="text-3xl font-bold text-white mb-3">
              Teammate
            </h2>

            <p className="text-slate-400 mb-8">
              Join an existing project and collaborate with your team.
            </p>

            <div className="flex items-center gap-2 text-blue-300 font-semibold">
              Continue
              <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
            </div>
          </button>

          {/* Leader */}
          <button
            onClick={() => navigate("/Projects/Add")}
            className="group text-left bg-white/10 backdrop-blur-xl
            border border-white/10 rounded-3xl p-9
            hover:bg-indigo-500/15 hover:border-indigo-400/50
            hover:-translate-y-2 transition-all duration-300
            shadow-xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/20
            flex items-center justify-center text-indigo-300 mb-7
            group-hover:scale-110 transition-transform">
              <GoProject size={34} />
            </div>

            <h2 className="text-3xl font-bold text-white mb-3">
              Leader
            </h2>

            <p className="text-slate-400 mb-8">
              Create a new project and manage your team.
            </p>

            <div className="flex items-center gap-2 text-indigo-300 font-semibold">
              Continue
              <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
            </div>
          </button>

        </div>

        <p className="text-center text-slate-500 text-sm mt-10">
          PM · Project Management System
        </p>

      </div>
    </div>
  );
}

export default ChooseRole;
