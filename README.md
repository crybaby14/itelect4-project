# Student Management System

## Project Description

This project is a simple Student Management System developed using TypeScript. It demonstrates the use of interfaces, generic functions, generic interfaces, utility types, and enums while maintaining type safety.

## Interfaces

- User
- Course
- Submission
- ApiResponse<T>

## Utility Types

- UserUpdate (Partial<User>)
- UserPreview (Pick<User>)
- PublicUser (Omit<User>)
- RoleCount (Record)

## Generic Function

- getFirst<T>()

## Enum

- UserRole

## How to Install

```bash
npm install
```

## How to Run

```bash
npx ts-node src/index.ts
```

## Check for TypeScript Errors

```bash
npx tsc --noEmit
```