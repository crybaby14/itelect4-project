import { z } from "zod";

export const courseSchema = z
  .object({
    name: z
      .string()
      .min(3, "Course name must be at least 3 characters."),

    units: z
      .number({
        error: "Units is required.",
      })
      .min(1, "Minimum is 1 unit.")
      .max(6, "Maximum is 6 units."),

    semester: z
      .string()
      .min(3, "Semester is required."),
  })
  .refine(
    (data) => !data.name.toLowerCase().includes("test"),
    {
      message: "Course name cannot contain 'test'.",
      path: ["name"],
    }
  );

export type CourseFormData = z.infer<typeof courseSchema>;