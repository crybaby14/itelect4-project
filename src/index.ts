import type {
    User,
    ApiResponse,
    UserUpdate,
    UserPreview,
    PublicUser,
} from "../types/index.js";

import { UserRole } from "../types/index.js";

// Returns a sample user
function getUser(id: number): User {
    return {
        id,
        name: "Juan dela Cruz",
        email: "juan@example.com",
        role: "student",
        isActive: true,
        score: 95.5,
    };
}

// Calculates the letter grade
function calculateGrade(score: number, maxScore: number): string {
    const percentage: number = (score / maxScore) * 100;

    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";

    return "F";
}

// Formats a course description
function formatCourse(
    name: string,
    units: number,
    semester: string
): string {
    return `${name} (${units} units) - ${semester}`;
}

// ===== GENERIC FUNCTION =====
function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

// ===== MAIN =====
const user: User = getUser(1);

// Generic function example
const users: User[] = [user];
const firstUser = getFirst(users);

// Generic interface example
const response: ApiResponse<User> = {
    success: true,
    data: user,
};

// Utility Types examples
const updateUser: UserUpdate = {
    name: "Pedro Santos",
};

const preview: UserPreview = {
    id: user.id,
    name: user.name,
    role: user.role,
};

const publicUser: PublicUser = {
    id: user.id,
    name: user.name,
    role: user.role,
    score: user.score,
};

// Enum example
const role: UserRole = UserRole.Student;

// ===== OUTPUT =====
console.log("User:");
console.log(user);

console.log("\nFirst User:");
console.log(firstUser);

console.log("\nAPI Response:");
console.log(response);

console.log("\nUpdated User:");
console.log(updateUser);

console.log("\nUser Preview:");
console.log(preview);

console.log("\nPublic User:");
console.log(publicUser);

console.log("\nUser Role:");
console.log(role);

console.log("\nGrade:");
console.log(calculateGrade(85, 100));

console.log("\nCourse:");
console.log(formatCourse("IT Elective 4", 3, "1st Semester"));