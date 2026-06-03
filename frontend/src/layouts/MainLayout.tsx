import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaClipboardList,
  FaUserShield,
  FaPlusCircle,
} from "react-icons/fa";
import { useState, useEffect } from "react";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark",
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  return (
    <div
      className={`flex min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* Sidebar */}
      <div className="w-64 bg-black text-white p-5">
        <h1 className="text-2xl font-bold mb-10">Campus Booking</h1>

        <div className="mb-10">
          <h2 className="text-xl font-bold">{user.name}</h2>

          <p
            className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${
              user.role === "ADMIN"
                ? "bg-red-500"
                : user.role === "FACULTY"
                  ? "bg-blue-500"
                  : "bg-green-500"
            }`}
          >
            {user.role}
          </p>
        </div>

        <nav className="flex flex-col gap-5">
          <Link
            to="/dashboard"
            className={`flex items-center gap-3 hover:text-yellow-400 ${
              location.pathname === "/dashboard" ? "text-yellow-400" : ""
            }`}
          >
            <FaHome />
            Dashboard
          </Link>

          <Link
            to="/resources"
            className={`flex items-center gap-3 hover:text-yellow-400 ${
              location.pathname === "/resources" ? "text-yellow-400" : ""
            }`}
          >
            <FaBook />
            Resources
          </Link>

          <Link
            to="/my-bookings"
            className={`flex items-center gap-3 hover:text-yellow-400 ${
              location.pathname === "/my-bookings" ? "text-yellow-400" : ""
            }`}
          >
            <FaClipboardList />
            My Bookings
          </Link>

          {user.role === "ADMIN" && (
            <>
              <Link
                to="/admin"
                className={`flex items-center gap-3 hover:text-yellow-400 ${
                  location.pathname === "/admin" ? "text-yellow-400" : ""
                }`}
              >
                <FaUserShield />
                Admin
              </Link>

              <Link
                to="/create-resource"
                className={`flex items-center gap-3 hover:text-yellow-400 ${
                  location.pathname === "/create-resource"
                    ? "text-yellow-400"
                    : ""
                }`}
              >
                <FaPlusCircle />
                Create Resource
              </Link>
            </>
          )}
        </nav>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="mt-10 bg-gray-700 p-2 rounded-lg w-full hover:bg-gray-600"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-4 bg-red-500 p-2 rounded-lg w-full hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 p-10 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
