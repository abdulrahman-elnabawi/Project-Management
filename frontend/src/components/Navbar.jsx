
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleAboutClick = () => {
    setIsOpen(false);

    if (location.pathname === "/") {
      document.getElementById("features")?.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      navigate("/#features");
    }
  };

  return (
    <div className="text-sm text-white w-full">
      <div className="text-center font-medium py-2 bg-blue-600">
        Welcome to <span className="font-bold">PM</span>
        {" "} | Manage your projects smarter.
      </div>

      <nav className="relative min-h-[70px] flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 bg-gray-900 text-white border-b border-gray-700 shadow-lg">

        <ul className="hidden md:flex items-center gap-9 mx-auto">
          <li>
            <Link to="/" className="hover:text-blue-400 transition">
              Home
            </Link>
          </li>

          <li>
            <button
              onClick={handleAboutClick}
              className="text-slate-300 hover:text-blue-400 transition"
            >
              About
            </button>
          </li>
        </ul>

        <button
          aria-label="Toggle menu"
          type="button"
          className="inline-block md:hidden active:scale-90 transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 30 30"
            fill="currentColor"
          >
            <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
          </svg>
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-gray-900 border-t border-gray-700 shadow-xl p-6 md:hidden z-50">
            <ul className="flex flex-col gap-5 text-base">
              <li>
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-blue-400 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <button
                  onClick={handleAboutClick}
                  className="text-slate-300 hover:text-blue-400 transition"
                >
                  About
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
}
