import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import CourseCard from "../components/CourseCard";
import { getCourses } from "../api/client";
import type { Course } from "../types";

function ItemsPage() {
  const {
    data: courses = [],
    isLoading,
    error,
  } = useQuery<Course[]>({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  if (isLoading) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold">Loading courses...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-red-500">
        <h2 className="text-2xl font-bold">
          Failed to load courses.
        </h2>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="mb-6 text-4xl font-bold">
        Courses
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Link
            key={course.id}
            to={`/courses/${course.id}`}
          >
            <CourseCard course={course} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ItemsPage;