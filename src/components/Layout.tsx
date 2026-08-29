import { Link, Outlet } from "react-router-dom";
import useUIStore from "../store/uiStore";

function Layout() {
  const { darkMode, toggleDarkMode } = useUIStore();

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-gray-900 text-white"
          : "min-h-screen bg-white text-black"
      }
    >
      <nav className="flex items-center gap-4 border-b p-4">
        <Link to="/">Home</Link>

        <Link to="/courses">Courses</Link>

        <Link to="/courses/add">Add Course</Link>

        <Link to="/login">Login</Link>

        <button
          onClick={toggleDarkMode}
          className="ml-auto rounded border px-3 py-1"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;