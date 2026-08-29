import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createCourse } from "../api/client";

function AddCoursePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [name, setName] = useState("");
  const [units, setUnits] = useState(3);
  const [semester, setSemester] = useState("");

  const mutation = useMutation({
    mutationFn: createCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });

      navigate("/courses");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutation.mutate({
      name,
      units,
      semester,
    });
  };

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Add Course
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-md"
      >
        <input
          type="text"
          placeholder="Course Name"
          className="w-full border p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Units"
          className="w-full border p-2"
          value={units}
          onChange={(e) =>
            setUnits(Number(e.target.value))
          }
        />

        <input
          type="text"
          placeholder="Semester"
          className="w-full border p-2"
          value={semester}
          onChange={(e) =>
            setSemester(e.target.value)
          }
        />

        <button
          className="rounded bg-blue-600 px-4 py-2 text-white"
          type="submit"
        >
          Add Course
        </button>
      </form>
    </div>
  );
}

export default AddCoursePage;