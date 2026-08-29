import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getCourse } from "../api/client";
import type { Course } from "../types";

function ItemDetailPage() {
  const { id } = useParams<{ id: string }>();

  const {
    data: course,
    isLoading,
    error,
  } = useQuery<Course>({
    queryKey: ["course", id],
    queryFn: () => getCourse(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }

  if (error || !course) {
    return <div className="p-8">Course not found.</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">{course.name}</h1>

      <p className="mt-4">
        <strong>Units:</strong> {course.units}
      </p>

      <p>
        <strong>Semester:</strong> {course.semester}
      </p>
    </div>
  );
}

export default ItemDetailPage;