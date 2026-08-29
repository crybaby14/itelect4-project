import type { Course } from "../types";

const API_URL = "http://localhost:3001";

/**
 * Get all courses
 */
export async function getCourses(): Promise<Course[]> {
  const response = await fetch(`${API_URL}/courses`);

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export async function getCourse(id: string): Promise<Course> {
  const response = await fetch(`${API_URL}/courses/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch course");
  }

  return response.json();
}

/**
 * Create a new course
 */
export async function createCourse(
  course: Omit<Course, "id">
): Promise<Course> {
  const response = await fetch(`${API_URL}/courses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(course),
  });

  if (!response.ok) {
    throw new Error("Failed to create course");
  }

  return response.json();
}