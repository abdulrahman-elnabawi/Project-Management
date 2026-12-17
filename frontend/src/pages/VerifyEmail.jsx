import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../axios";
import { FiMail, FiShield } from "react-icons/fi";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!/^\d{6}$/.test(code)) {
      setMessage("Please enter a valid 6-digit code.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/verify-email", {
        email,
        code,
      });

      navigate("/Login", {
        state: { verified: true, email },
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Verification failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#111c2e]/80 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-[#0b1220] via-[#111c2e] to-[#172554]">
      <div className="w-full max-w-md">
        <div className="bg-white/[0.06] border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4">
              <FiShield className="text-blue-400 text-2xl" />
            </div>

            <h1 className="text-2xl font-bold text-white mb-2">
              Verify Your Email
            </h1>

            <p className="text-gray-400 text-sm">
              Enter the 6-digit code sent to your email address.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Verification Code
              </label>

              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) =>
                  setCode(e.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter 6-digit code"
                className={inputClass}
                required
              />
            </div>

            {message && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                <p className="text-sm text-red-400">{message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition"
            >
              {loading ? "Verifying..." : "Verify Email"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-7">
            Already verified?{" "}
            <Link
              to="/Login"
              className="text-blue-400 font-semibold hover:text-blue-300"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}