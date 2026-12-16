
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../axios";
import {
  FiUser,
  FiMail,
  FiLock,
  FiLayers,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/register", {
        name,
        email,
        password,
      });

      const token = response.data.token;

      if (token) {
        localStorage.setItem("token", token);
      }

      navigate("/Login");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        Object.values(error.response?.data?.errors || {})
          .flat()
          .join(" ") ||
        error.message ||
        "An error occurred. Please try again.";

      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#111c2e]/80 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554]">
      <div className="w-full max-w-md">

        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-8">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-900/30">
            <FiLayers className="text-white text-2xl" />
          </div>

          <span className="text-2xl font-bold text-white">
            Project<span className="text-blue-400">Hub</span>
          </span>
        </Link>

        {/* Register Card */}
        <div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl">

          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <FiUser className="text-blue-400 text-2xl" />
            </div>

            <h1 className="text-2xl font-bold text-white mb-2">
              Create Account
            </h1>

            <p className="text-gray-400 text-sm">
              Join ProjectHub and start managing your projects.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>

              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className={inputClass}
                  required
                  autoComplete="name"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className={inputClass}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className={inputClass}
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <FiCheckCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className={inputClass}
                  required
                  autoComplete="new-password"
                />
              </div>
            </div>

            {/* Error Message */}
            {message && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                <p className="text-sm text-red-400">{message}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl shadow-lg shadow-blue-900/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              {loading ? "Creating Account..." : "Create Account"}

              {!loading && <FiArrowRight />}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-400 mt-7">
            Already have an account?{" "}
            <Link
              to="/Login"
              className="text-blue-400 font-semibold hover:text-blue-300 transition"
            >
              Log In
            </Link>
          </p>
        </div>

        <p className="text-center text-gray-500 text-xs mt-6">
          © {new Date().getFullYear()} ProjectHub. All rights reserved.
        </p>
      </div>
    </div>
  );
}
