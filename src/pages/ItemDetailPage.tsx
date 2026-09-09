import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { getCourse } from "../api/client";
import { Button } from "../components/ui/button";

function ItemDetailPage() {
  const { id } = useParams();

  const {
    data: course,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourse(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="text-center mt-10">
        <p>Loading course...</p>
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="text-center mt-10">
        <h1 className="text-2xl font-bold text-red-500">
          Course not found
        </h1>

        <Link to="/courses">
          <Button className="mt-6">
            Back to Courses
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Course Details
        </h1>

        <p className="text-gray-500">
          View complete information about this course.
        </p>
      </div>

      <div className="border rounded-xl p-6 shadow-sm space-y-5">

        <div>
          <h2 className="text-sm text-gray-500">
            Course Name
          </h2>

          <p className="text-xl font-semibold">
            {course.name}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <h2 className="text-sm text-gray-500">
              Units
            </h2>

            <p className="text-lg font-medium">
              {course.units}
            </p>
          </div>

          <div>
            <h2 className="text-sm text-gray-500">
              Semester
            </h2>

            <p className="text-lg font-medium">
              {course.semester}
            </p>
          </div>

        </div>

      </div>

      <Link to="/courses">
        <Button variant="outline">
          ← Back to Courses
        </Button>
      </Link>

    </div>
  );
}

export default ItemDetailPage;