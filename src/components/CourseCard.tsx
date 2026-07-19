import type { Course } from "../types";

interface CourseCardProps {
  course: Course;
}

function CourseCard({ course }: CourseCardProps) {
  return (
    <div>
      <h2>{course.name}</h2>
      <p>Units: {course.units}</p>
      <p>Semester: {course.semester}</p>
    </div>
  );
}

export default CourseCard;