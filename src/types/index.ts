export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  score: number;
}

export interface Course {
  id: number;
  name: string;
  units: number;
  semester: string;
}

export interface Submission {
  id: number;
  userId: number;
  courseId: number;
  submittedAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export type UserUpdate = Partial<User>;
export type UserPreview = Pick<User, "id" | "name" | "role">;
export type PublicUser = Omit<User, "email" | "isActive">;

export type RoleCount = Record<
  "student" | "admin" | "instructor",
  number
>;

export const UserRole = {
  Student: "student",
  Admin: "admin",
  Instructor: "instructor",
} as const;

export type UserRole =
  (typeof UserRole)[keyof typeof UserRole];