import { Link } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getCourses,
  deleteCourse,
} from "../api/client";

import useUIStore from "../store/uiStore";

import { Button } from "../components/ui/button";

function ItemsPage() {
  const { darkMode } = useUIStore();

  const queryClient = useQueryClient();

  const {
    data: courses = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["courses"],
    queryFn: getCourses,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
    },
  });

  if (isLoading) {
    return (
      <p className={darkMode ? "text-white" : "text-black"}>
        Loading courses...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-red-500">
        Failed to load courses.
      </p>
    );
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1
            className={`text-3xl font-bold ${
              darkMode ? "text-white" : "text-slate-900"
            }`}
          >
            Courses
          </h1>

          <p
            className={
              darkMode
                ? "text-slate-400"
                : "text-slate-600"
            }
          >
            Manage all available courses.
          </p>
        </div>

        <Link to="/courses/add">
          <Button>
            Add Course
          </Button>
        </Link>

      </div>

      {/* Empty State */}
      {courses.length === 0 ? (
        <div
          className={`rounded-xl border p-8 text-center ${
            darkMode
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-gray-300"
          }`}
        >
          <p
            className={
              darkMode
                ? "text-slate-400"
                : "text-slate-600"
            }
          >
            No courses found.
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          {courses.map((course) => (
            <div
              key={course.id}
              className={`flex items-center justify-between rounded-xl border p-5 shadow-sm ${
                darkMode
                  ? "bg-slate-900 border-slate-700"
                  : "bg-white border-gray-300"
              }`}
            >

              <div>
                <h2
                  className={`text-xl font-semibold ${
                    darkMode
                      ? "text-white"
                      : "text-slate-900"
                  }`}
                >
                  {course.name}
                </h2>

                <p
                  className={
                    darkMode
                      ? "text-slate-400"
                      : "text-slate-600"
                  }
                >
                  {course.semester}
                </p>

                <p
                  className={`mt-1 text-sm ${
                    darkMode
                      ? "text-slate-300"
                      : "text-slate-700"
                  }`}
                >
                  {course.units} Units
                </p>
              </div>

              <div className="flex gap-2">

                <Link to={`/courses/${course.id}`}>
                  <Button>
                    View Details
                  </Button>
                </Link>

                <Button
                  variant="destructive"
                  onClick={() => {
                    if (
                      confirm(
                        `Delete "${course.name}"?`
                      )
                    ) {
                      deleteMutation.mutate(course.id);
                    }
                  }}
                >
                  Delete
                </Button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default ItemsPage;