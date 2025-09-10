import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/auth.service";

// Functional Component biasa (function declaration)
function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Handle logout
  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="text-2xl font-extrabold text-indigo-600 tracking-tight">
          ✍️ MyNotes
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-6">
          {token && (
            <Link
              to="/notes"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Notes
            </Link>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-indigo-600 font-medium transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-5 py-2 rounded-full shadow hover:bg-indigo-700 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-full shadow hover:bg-red-600 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
