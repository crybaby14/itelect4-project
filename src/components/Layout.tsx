import { NavLink, Outlet } from "react-router-dom";

import useAuthStore from "../store/authStore";
import useUIStore from "../store/uiStore";

function Layout() {
  const { userName, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useUIStore();

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-slate-900 text-white"
          : "min-h-screen bg-slate-100 text-slate-900"
      }
    >
      <header
        className={
          darkMode
            ? "bg-slate-800 border-b border-slate-700"
            : "bg-white border-b"
        }
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-xl font-bold text-blue-500">
            CourseMS
          </h1>

          <nav className="flex gap-6 text-sm font-medium">
            <NavLink to="/">Home</NavLink>

            <NavLink to="/courses">Courses</NavLink>

            <NavLink to="/courses/add">
              Add Course
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">

            <button
              onClick={toggleDarkMode}
              className="px-3 py-1 rounded border text-sm"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>

            {userName ? (
              <>
                <span className="text-sm">
                  {userName}
                </span>

                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
              >
                Login
              </NavLink>
            )}

          </div>

        </div>
      </header>

      <main className="max-w-6xl mx-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;