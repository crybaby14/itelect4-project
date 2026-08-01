import "./App.css";
import { useState, useEffect, useRef } from "react";

import UserCard from "./components/UserCard";
import CourseCard from "./components/CourseCard";
import SubmissionBadge from "./components/SubmissionBadge";

import type { User, Course, Submission } from "./types";

import useToggle from "./hooks/useToggle";
import usePrevious from "./hooks/usePrevious";

// ======================
// Mock Data (GT1)
// ======================

const user: User = {
  id: 1,
  name: "Juan Dela Cruz",
  email: "juan@example.com",
  role: "student",
  isActive: true,
  score: 95,
};

const course: Course = {
  id: 1,
  name: "ITELECT4",
  units: 3,
  semester: "1st Semester AY 2026-2027",
};

const submission: Submission = {
  id: 1,
  userId: 1,
  courseId: 1,
  submittedAt: new Date(),
};

function App() {
  // ======================
  // useState
  // ======================

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");

  // ======================
  // useRef
  // ======================

  const searchInputRef = useRef<HTMLInputElement>(null);

  // ======================
  // Custom Hooks
  // ======================

  const [showDetails, toggleDetails] = useToggle(false);
  const previousSearch = usePrevious(searchTerm);

  // ======================
  // useEffect
  // ======================

  useEffect(() => {
    setTimeout(() => {
      setCourses([course]);
      setIsLoading(false);

      // Focus the search box after loading
      searchInputRef.current?.focus();
    }, 500);
  }, []);

  // ======================
  // Typed onChange
  // ======================

  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setSearchTerm(e.target.value);
  };

  // ======================
  // Filter Courses
  // ======================

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Student Management System</h1>

      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search Course..."
        value={searchTerm}
        onChange={handleSearchChange}
      />

      {previousSearch &&
        previousSearch !== searchTerm && (
          <p>Previous Search: {previousSearch}</p>
        )}

      <hr />

      <UserCard user={user} onSelect={setSelectedUser} />

      {selectedUser && (
        <p>
          <strong>Selected User:</strong> {selectedUser.name}
        </p>
      )}

      <button onClick={toggleDetails}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && (
        <>
          <hr />

          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

          <hr />

          <SubmissionBadge submission={submission} />
        </>
      )}
    </div>
  );
}

export default App;