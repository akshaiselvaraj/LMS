# Kalvi (கல்வி) — Learning Management System

A full-stack LMS with a chalkboard-and-marigold identity. Students enroll in courses,
complete lessons in order, and watch their **kolam-dot progress** fill in. Instructors
create draft courses, add lessons, and publish. Admins see everyone.

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router, Axios, TanStack Query |
| Backend | Node.js, Express, TypeScript — layered (Routes → Controllers → Services → Repositories) |
| Auth | JWT + bcryptjs password hashing, role-based middleware (ADMIN / INSTRUCTOR / STUDENT) |
| Validation | Zod schemas via custom middleware |
| Database | PostgreSQL + Prisma ORM (migrations + seed) |

## Prerequisites

- Node.js 18+ (20+ recommended)
- PostgreSQL running locally (pgAdmin 4 optional, for browsing the DB)

## Setup — 5 steps

### 1. Create the database

In pgAdmin (or psql), create an empty database named `kalvi_lms`.

```sql
CREATE DATABASE kalvi_lms;
```

### 2. Configure the backend

```bash
cd backend
copy .env.example .env      # Windows  (use `cp` on macOS/Linux)
```

Edit `.env`:
- `DATABASE_URL` — put your Postgres password (default user is `postgres`, port `5432`)
- `JWT_SECRET` — any long random string

### 3. Install, migrate, seed

```bash
cd backend
npm install
npx prisma migrate dev --name init
npm run prisma:seed
npm run dev            # API on http://localhost:4000
```

### 4. Run the frontend (new terminal)

```bash
cd frontend
npm install
npm run dev            # App on http://localhost:5173
```

Vite proxies `/api` to port 4000, so no CORS config is needed in dev.

### 5. Log in with a seeded account

| Role | Email | Password |
|---|---|---|
| Admin | admin@kalvi.dev | password123 |
| Instructor | instructor@kalvi.dev | password123 |
| Student | student@kalvi.dev | password123 |

## Business rules (enforced in the service layer)

- Only the owning instructor (or an admin) can edit/delete a course or its lessons
- Unpublished courses are invisible to students — even by direct URL
- Students can only complete lessons in courses they're enrolled in
- No duplicate enrollments or duplicate lesson completions (DB unique constraints)
- Progress is always computed (completions / lessons), never stored

## API overview

```
POST   /api/auth/register        POST  /api/auth/login        GET /api/auth/me
GET    /api/courses              GET   /api/courses/:id
GET    /api/courses/mine         POST  /api/courses                     (instructor)
PATCH  /api/courses/:id          DELETE /api/courses/:id                (owner)
POST   /api/courses/:courseId/lessons                                   (owner)
GET    /api/lessons/:id          PATCH/DELETE /api/lessons/:id          (owner)
POST   /api/courses/:id/enroll   GET   /api/courses/:id/progress        (student)
POST   /api/lessons/:id/complete GET   /api/me/enrollments              (student)
GET    /api/admin/users                                                  (admin)
```

## Troubleshooting

- **"Couldn't load courses"** → backend isn't running, or migration hasn't run
- **Prisma can't connect** → check the password/port in `DATABASE_URL`; make sure Postgres service is running
- **Port 4000 busy** → change `PORT` in `backend/.env` and the proxy target in `frontend/vite.config.ts`
