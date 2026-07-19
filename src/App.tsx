import "./App.css";

import UserCard from "./components/UserCard";
import CourseCard from "./components/CourseCard";
import SubmissionBadge from "./components/SubmissionBadge";

import type { User, Course, Submission } from "./types";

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
  const handleSelectUser = (selectedUser: User) => {
    alert(`Selected: ${selectedUser.name}`);
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <UserCard user={user} onSelect={handleSelectUser} />

      <hr />

      <CourseCard course={course} />

      <hr />

      <SubmissionBadge submission={submission} />
    </div>
  );
}

export default App;