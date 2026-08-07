import type { Course } from "../types";

interface CourseCardProps {
  course: Course;
}

function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
      <h2 className="text-2xl font-bold text-green-600 mb-4">
        {course.name}
      </h2>

      <div className="space-y-2">
        <p>
          <span className="font-semibold">Units:</span>{" "}
          {course.units}
        </p>

        <p>
          <span className="font-semibold">Semester:</span>{" "}
          {course.semester}
        </p>
      </div>
    </div>
  );
}

export default CourseCard;