import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createCourse } from "../api/client";
import {
  courseSchema,
  type CourseFormData,
} from "../schema/courseSchema";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";

function AddCoursePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      name: "",
      units: 3,
      semester: "",
    },
  });

  const mutation = useMutation({
    mutationFn: createCourse,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });

      navigate("/courses");
    },
  });

  const onSubmit = (data: CourseFormData) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Add Course
        </h1>

        <p className="text-gray-500 mt-1">
          Create a new course for your course list.
        </p>
      </div>

      <div className="border rounded-xl p-6 shadow-sm">

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>
            <Label htmlFor="name">
              Course Name
            </Label>

            <Input
              id="name"
              placeholder="Web Development"
              {...register("name")}
            />

            {errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="units">
              Units
            </Label>

            <Input
              id="units"
              type="number"
              {...register("units", {
                valueAsNumber: true,
              })}
            />

            {errors.units && (
              <p className="text-red-500 text-sm mt-1">
                {errors.units.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="semester">
              Semester
            </Label>

            <Input
              id="semester"
              placeholder="First Semester"
              {...register("semester")}
            />

            {errors.semester && (
              <p className="text-red-500 text-sm mt-1">
                {errors.semester.message}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-2">

            <Button
              type="submit"
              disabled={mutation.isPending}
            >
              {mutation.isPending
                ? "Adding..."
                : "Add Course"}
            </Button>

            <Link to="/courses">
              <Button
                type="button"
                variant="outline"
              >
                Cancel
              </Button>
            </Link>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddCoursePage;