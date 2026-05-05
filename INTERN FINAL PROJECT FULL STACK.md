INTERN FINAL PROJECT: FULL STACK
PROJECT SETUP (STANDARDIZED)
Objective
Build a scalable, maintainable full-stack application using the required stack while strictly
following folder structure, naming conventions, separation of concerns, and coding
standards.
FRONTEND TASK (React + TypeScript + Tailwind)
Required Stack
● React (TSX)
● Tailwind CSS
● Fetch API (no Axios unless justified)
● Firebase Hosting
Standard Folder Structure (Improved)
app/
│
├── assets/
│ ├── images/
│ ├── files/
│ └── json/
│
├── components/
│ ├── ui/ # Small reusable UI (Button, Input, Modal)
│ ├── common/ # Shared across app (Header, Footer, Layout)
│ ├── domain/ # Business-specific (UserCard, ProductItem)
│ ├── module/ # Feature-based components (AuthModule, DashboardModule)
│ └── pages/ # Page-level components (HomePage, LoginPage)
│
├── configuration/ # App config (env mapping, constants, API config)
│
├── hooks/ # Custom hooks (useAuth, useFetch, useDebounce)
│
├── routes/ # Route definitions and guards
│
├── services/ # API calls (pure fetch logic)
│
├── utils/ # Helpers (formatters, validators)
│
├── types/ # Global TypeScript types/interfaces
│
├── index.tsx
├── routes.ts
└── app.css
Frontend Responsibilities (Checklist)
Setup
● Initialize React with TypeScript
● Configure Tailwind properly
● Setup Firebase Hosting
● Setup environment config (API base URL)
Component Architecture
● Use atomic structure mindset
● UI components must be dumb/presentational only
● Business logic must NOT be inside UI components
● Pages should only orchestrate modules
API Integration
● Use Fetch API only
● Centralize API calls in /services
● Handle:
○ Loading state
○ Error handling
○ Response parsing
State Management
● Use React state/hooks properly
● Avoid prop drilling → use hooks or context if needed
● No unnecessary global state
UI/UX
● Follow consistent spacing (Tailwind scale)
● Mobile responsive
● Accessible (labels, buttons, semantic HTML)
Code Quality
● No inline styles (unless dynamic)
● No hardcoded values (use constants/config)
● Reusable components
Naming Convention (Frontend)
Type Format Example
Component
s
PascalCase UserCard.tsx
Hooks camelCase (use prefix) useAuth.ts
Files kebab-case OR
PascalCase
user-service
.ts
Variables camelCase userData
Constants UPPER_SNAKE_CASE API_BASE_URL
Coding Standards (Frontend)
● One component per file
● Max 200–300 lines per file
● Extract logic into hooks
● Avoid nested logic in JSX
● Use early returns
BACKEND TASK (Express + Prisma + MongoDB)
Required Stack
● Express.js
● TypeScript
● Prisma ORM
● MongoDB
Standard Folder Structure (Improved)
app/
│
├── modules/ # Feature-based structure
│ └── user/
│ ├── user.router.ts
│ ├── user.controller.ts
│ ├── user.service.ts
│ ├── user.repository.ts
│ ├── user.model.ts (if needed)
│ └── user.types.ts
│
├── assets/
│ ├── images/
│ ├── files/
│ └── json/
│
├── configuration/ # DB, env, app config
│
├── middleware/ # Auth, error handler, logger
│
├── helper/ # Utility functions
│
├── prisma/ # Prisma schema & config
│
├── types/ # Global types
│
├── index.ts # App entry point
├── server.ts # Server bootstrap
└── .env
Backend Responsibilities (Checklist)
Setup
● Initialize Express with TypeScript
● Setup Prisma with MongoDB
● Configure environment variables
● Setup global error handler
Layered Architecture (MANDATORY)
Follow this strict flow:
Route → Controller → Service → Repository → Database
● Router → handles endpoints only
● Controller → handles request/response
● Service → business logic
● Repository → database queries (Prisma)
Middleware
● Error handling middleware
● Auth middleware (if needed)
● Logging middleware
Business Logic
● Must be inside service layer only
● No logic inside controllers
Database
● Use Prisma properly
● No raw queries unless necessary
● Use schema modeling correctly
Code Quality
● Use async/await only
● No callback hell
● Proper error handling
Naming Convention (Backend)
Type Format Example
Files kebab-case user.controlle
r.ts
Classes PascalCase UserService
Functions camelCase getUserById
Variables camelCase userData
ENV UPPER_SNAKE_CASE DATABASE_URL
Coding Standards (Backend)
● Max 300 lines per file
● One responsibility per file
● Use interfaces/types
● Avoid duplicate logic
● Always validate input
CORE PRINCIPLES (VERY IMPORTANT)
Separation of Concerns
Each layer has ONE responsibility:
Layer Responsibility
UI Display
Hooks Logic reuse
Services (FE) API calls
Controller HTTP handling
Service (BE) Business logic
Repository Data access
🔹 DRY (Don’t Repeat Yourself)
● Reuse helpers, hooks, services
🔹 Scalability
● Code should support adding features without breaking structure
🔹 Clean Code
● Readable > clever
● Short functions
● Clear naming
BONUS TASKS (FOR IMPROVEMENT)
● Add basic authentication (JWT)
● Add role-based access
● Add pagination & filtering
● Add form validation (frontend + backend)
● Add logging system
● Add API response standard format:
{
success: boolean,
message: string,
data: any
}
FINAL DELIVERABLE CHECKLIST
● Clean folder structure
● Working frontend + backend
● API integration complete
● Follows naming conventions
● No console logs in production
● Code is readable and modular
● Proper error handling implemented