import { useState, useEffect, useRef } from "react";
import "./App.css";

import UserCard from "./components/UserCard";
import CourseCard from "./components/CourseCard";
import SubmissionBadge from "./components/SubmissionBadge";

import type { User, Course, Submission } from "./types";

import useToggle from "./hooks/useToggle";
import usePrevious from "./hooks/usePrevious";

function App() {
  // Loading & Error State
  const [loading, setLoading] = useState(true);
  const [error] = useState("");

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  // Selected User
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Mock Data
  const [user, setUser] = useState<User | null>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [submission, setSubmission] = useState<Submission | null>(null);

  // Custom Hooks
  const [darkMode, toggleDarkMode] = useToggle(false);
  const previousSearch = usePrevious(searchTerm);

  // useRef
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    inputRef.current?.focus();

    setTimeout(() => {
      setUser({
        id: 1,
        name: "Juan Dela Cruz",
        email: "juan@example.com",
        role: "student",
        isActive: true,
        score: 95,
      });

      setCourse({
        id: 1,
        name: "ITELECT4",
        units: 3,
        semester: "1st Semester AY 2026-2027",
      });

      setSubmission({
        id: 1,
        userId: 1,
        courseId: 1,
        submittedAt: new Date(),
      });

      setLoading(false);
    }, 1000);
  }, []);

  const handleSearch = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchTerm(e.target.value);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="text-xl font-bold text-blue-600 animate-pulse">
          Loading...
        </div>
      </div>
    );
  }

  if (error !== "") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-red-100">
        <div className="bg-red-500 text-white p-6 rounded-xl shadow-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!user || !course || !submission) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-all p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-bold">
            Student Management System
          </h1>

          <button
            onClick={toggleDarkMode}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        <input
          ref={inputRef}
          type="text"
          placeholder="Search Course..."
          value={searchTerm}
          onChange={handleSearch}
          className="w-full mb-6 p-3 rounded-lg border border-gray-300 dark:bg-gray-800"
        />

        <p className="mb-6 text-gray-500">
          Previous Search: {previousSearch ?? "None"}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <UserCard
            user={user}
            onSelect={setSelectedUser}
            compact
          />

          <CourseCard course={course} />

          <SubmissionBadge submission={submission} />

        </div>

        {selectedUser && (
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-2">
              Selected User
            </h2>

            <p>{selectedUser.name}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;