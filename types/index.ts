// ==========================
// INTERFACES
// ==========================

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

// ==========================
// GENERIC INTERFACE
// ==========================

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

// ==========================
// UTILITY TYPES
// ==========================

// Partial<T>
export type UserUpdate = Partial<User>;

// Pick<T, K>
export type UserPreview = Pick<User, "id" | "name" | "role">;

// Omit<T, K>
export type PublicUser = Omit<User, "email" | "isActive">;

// Record<K, T>
export type RoleCount = Record<
    "student" | "admin" | "instructor",
    number
>;

// ==========================
// ENUMS
// ==========================

export enum UserRole {
    Student = "student",
    Admin = "admin",
    Instructor = "instructor",
}