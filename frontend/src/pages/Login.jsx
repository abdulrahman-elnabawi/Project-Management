
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../axios";
import {
  FiMail,
  FiLock,
  FiArrowRight,
  FiLayers,
  FiCheckCircle,
} from "react-icons/fi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await api.post("/login", {
        email,
        password,
      });

      const token = response.data.token;
      const user = response.data.user;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      setEmail("");
      setPassword("");

      navigate("/chooserole");
    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        error.response?.data?.message ||
          error.message ||
          "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full bg-transparent py-3 text-white outline-none placeholder-gray-500";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554] px-4 py-10">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-[120px]" />

      {/* Login Card */}
      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.06] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl md:p-10">

        {/* Logo */}
        <Link to="/" className="mb-8 flex items-center justify-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
            <FiLayers className="text-2xl text-white" />
          </div>

          <span className="text-2xl font-bold text-white">
            Project<span className="text-blue-400">Hub</span>
          </span>
        </Link>

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Welcome Back!
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Login to continue managing your projects and tasks.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111c2e]/80 px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <FiMail className="shrink-0 text-lg text-blue-400" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={inputStyle}
                autoComplete="email"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111c2e]/80 px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
              <FiLock className="shrink-0 text-lg text-blue-400" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={inputStyle}
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-gray-400">
              <input
                type="checkbox"
                className="h-4 w-4 accent-blue-500"
              />
              Remember me
            </label>

            <Link
              to="/ForgotPassword"
              className="text-blue-400 transition hover:text-blue-300"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Error Message */}
          {message && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {message}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/30 transition duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login to Account"}

            {!loading && (
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            )}
          </button>

        </form>

        {/* Register Link */}
        <div className="mt-7 border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/Register"
              className="font-semibold text-blue-400 transition hover:text-blue-300"
            >
              Sign Up
            </Link>
          </p>
        </div>

        {/* Back Home */}
        <Link
          to="/"
          className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500 transition hover:text-blue-400"
        >
          <FiCheckCircle />
          Back to Home
        </Link>

      </div>
    </div>
  );
}
