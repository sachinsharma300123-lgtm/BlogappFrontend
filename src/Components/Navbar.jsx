
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { account } from "../lib/appwrite";
import { logout } from "../Redux/authsSice";

export const Navbar = () => {
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { usersession } = useSelector((state) => state.auth);

  const logoutSession = async () => {
    try {
      setLoading(true);

      await account.deleteSession(usersession.$id);

      dispatch(logout());
      toast.success("Logout successfully");
      navigate("/login");
      setMenuOpen(false);
    } catch (error) {
      toast.error(error.message || "Error occurred while logging out");
    } finally {
      setLoading(false);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="text-2xl font-extrabold text-blue-600 tracking-tight hover:text-blue-700 transition"
          >
            Blog<span className="text-gray-900">App</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">

            <Link
              to="/"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Contact
            </Link>

            {/* Auth Section */}
            <div className="flex items-center space-x-3">
              {usersession ? (
                <>
                  <Link to={`/dashboard/${usersession.userId}`}>
                    <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                      Dashboard
                    </button>
                  </Link>

                  <button
                    onClick={logoutSession}
                    disabled={loading}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition disabled:opacity-60"
                  >
                    {loading ? "Signing out..." : "Logout"}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <button className="px-4 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition">
                      Login
                    </button>
                  </Link>

                  <Link to="/signup">
                    <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                      Sign Up
                    </button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              // X icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Hamburger icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">

            <div className="flex flex-col space-y-3">

              <Link
                to="/"
                onClick={closeMenu}
                className="px-3 py-2 rounded-lg text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={closeMenu}
                className="px-3 py-2 rounded-lg text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
              >
                About
              </Link>

              <Link
                to="/contact"
                onClick={closeMenu}
                className="px-3 py-2 rounded-lg text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
              >
                Contact
              </Link>

              {/* Mobile Auth */}
              <div className="flex flex-col gap-3 pt-2 border-t border-gray-200">

                {usersession ? (
                  <>
                    <Link
                      to={`/dashboard/${usersession.userId}`}
                      onClick={closeMenu}
                    >
                      <button className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                        Dashboard
                      </button>
                    </Link>

                    <button
                      onClick={logoutSession}
                      disabled={loading}
                      className="w-full px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition disabled:opacity-60"
                    >
                      {loading ? "Signing out..." : "Logout"}
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={closeMenu}>
                      <button className="w-full px-4 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition">
                        Login
                      </button>
                    </Link>

                    <Link to="/signup" onClick={closeMenu}>
                      <button className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                        Sign Up
                      </button>
                    </Link>
                  </>
                )}

              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};