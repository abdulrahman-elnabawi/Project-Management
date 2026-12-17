import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiFolder,
  FiTrendingUp,
  FiArrowRight,
  FiLayers,
  FiTarget,
  FiClock,
} from "react-icons/fi";

function Home() {
  const location = useLocation();

useEffect(() => {
  if (location.hash === "#features") {
    setTimeout(() => {
      document.getElementById("features")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  }
}, [location]);
  return (
    <div className="min-h-screen overflow-hidden bg-[#0b1220] text-white">

      {/* Navbar */}
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/20">
            <FiLayers className="text-2xl text-white" />
          </div>
          <span className="text-xl font-bold tracking-wide">
            P<span className="text-blue-400">M</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/Login"
            className="rounded-xl px-5 py-2.5 font-medium text-gray-300 transition hover:bg-white/10 hover:text-white"
          >
            Login
          </Link>

          <Link
            to="/Register"
            className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:bg-blue-500"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative">
        <div className="pointer-events-none absolute -top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-indigo-600/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <FiCheckCircle />
              Your work, organized in one place
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Manage Your Projects
              <span className="block bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                & Tasks with Ease
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-gray-400">
              Plan projects, organize tasks, track progress, and keep your
              team connected. Everything you need to get work done, all in
              one place.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/Register"
                className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-4 font-semibold text-white shadow-xl shadow-blue-900/30 transition hover:-translate-y-1 hover:from-blue-500 hover:to-indigo-500"
              >
                Get Started Free
                <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/Login"
                className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/10"
              >
                Login to Account
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-blue-400" />
                Easy to use
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-blue-400" />
                Stay organized
              </span>
              <span className="flex items-center gap-2">
                <FiCheckCircle className="text-blue-400" />
                Track progress
              </span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-blue-600/20 to-indigo-600/20 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl md:p-7">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Overview</p>
                  <h3 className="mt-1 text-xl font-bold">Dashboard</h3>
                </div>
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <FiLayers className="text-2xl" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-[#111c2e] p-5">
                  <FiFolder className="mb-4 text-2xl text-blue-400" />
                  <p className="text-sm text-gray-400">Projects</p>
                  <p className="mt-1 text-3xl font-bold">Organized</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#111c2e] p-5">
                  <FiCheckCircle className="mb-4 text-2xl text-indigo-400" />
                  <p className="text-sm text-gray-400">Tasks</p>
                  <p className="mt-1 text-3xl font-bold">On Track</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-[#111c2e] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <h4 className="font-semibold">Work Management</h4>
                  <FiTrendingUp className="text-xl text-blue-400" />
                </div>

                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                      <FiTarget className="text-xl" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Project Planning</p>
                      <p className="text-sm text-gray-500">Keep everything structured</p>
                    </div>
                    <FiCheckCircle className="text-blue-400" />
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-indigo-500/10 p-3 text-indigo-400">
                      <FiClock className="text-xl" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Task Tracking</p>
                      <p className="text-sm text-gray-500">Stay on top of deadlines</p>
                    </div>
                    <FiCheckCircle className="text-indigo-400" />
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-blue-400/10 bg-blue-500/10 p-4 text-center">
                <p className="text-sm font-medium text-blue-300">
                  One workspace. Better productivity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section  id="features" className="relative border-t border-white/5 bg-[#0e1728] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-400">
              Features
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Everything You Need to Work Smarter
            </h2>
            <p className="mt-4 leading-7 text-gray-400">
              Simple tools to help you manage your projects and get more done.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-white/[0.07]">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl text-blue-400">
                <FiCheckCircle />
              </div>
              <h3 className="mb-3 text-xl font-bold">Easy Task Management</h3>
              <p className="leading-7 text-gray-400">
                Create, update, and track your tasks with a clean and intuitive
                interface.
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-white/[0.07]">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 text-2xl text-indigo-400">
                <FiFolder />
              </div>
              <h3 className="mb-3 text-xl font-bold">Organize Projects</h3>
              <p className="leading-7 text-gray-400">
                Group tasks into projects and keep your work structured and
                organized.
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-white/[0.07]">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-2xl text-cyan-400">
                <FiTrendingUp />
              </div>
              <h3 className="mb-3 text-xl font-bold">Boost Productivity</h3>
              <p className="leading-7 text-gray-400">
                Stay focused with deadlines, progress tracking, and better
                project visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700/20 to-indigo-700/20" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10">
            <FiTarget className="text-3xl text-blue-400" />
          </div>

          <h2 className="text-3xl font-bold md:text-5xl">
            Ready to Get Things Done?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            Start managing your projects today and experience a smarter way
            to organize your work.
          </p>

          <Link
            to="/Register"
            className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-9 py-4 font-semibold text-white shadow-xl shadow-blue-900/30 transition hover:-translate-y-1 hover:from-blue-500 hover:to-indigo-500"
          >
            Create Your Account
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080e19] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center md:flex-row">
          <Link to="/" className="text-lg font-bold">
            Project<span className="text-blue-400">Management</span>
          </Link>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} PM. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm text-gray-400">
            <Link to="/Login" className="transition hover:text-blue-400">
              Login
            </Link>
            <Link to="/Register" className="transition hover:text-blue-400">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
