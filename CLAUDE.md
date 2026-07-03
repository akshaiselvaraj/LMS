# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview
Kalvi (கல்வி) is a full-stack LMS with a chalkboard-and-marigold identity. Students enroll in courses, complete
lessons in order, and watch their kolam-dot progress fill in. Instructors create draft courses, add lessons,
and publish. Admins see everyone. Three roles: `ADMIN`, `INSTRUCTOR`, `STUDENT`.

## Commands

### Backend (`backend/`)
- `npm install`
- `npx prisma migrate dev --name <name>` (or `npm run prisma:migrate`) — apply a schema change
- `npm run prisma:seed` — seed demo accounts (see below)
- `npm run dev` — tsx watch, API on `http://localhost:4000`
- `npm run build` — `tsc` → `dist/`; `npm start` runs the compiled output
- `npx tsc --noEmit` — type-check only

### Frontend (`frontend/`)
- `npm install`
- `npm run dev` — Vite dev server on `http://localhost:5173`, proxies `/api` → `:4000` (no CORS config needed)
- `npm run build` — `tsc && vite build`
- `npm run preview`
- `npx tsc --noEmit` — type-check only

Neither package has a test suite or linter configured — don't invent `test`/`lint` commands.

Backend requires a `.env` with `DATABASE_URL` and `JWT_SECRET` (both required — `config/env.ts` throws at
startup if missing); `JWT_EXPIRES_IN` (default `7d`) and `PORT` (default `4000`) are optional.

Seeded accounts (password `password123` for all): `admin@kalvi.dev`, `instructor@kalvi.dev`, `student@kalvi.dev`.

## Architecture

### Backend: strict one-directional layering
Routes → Controllers → Services → Repositories → Prisma → PostgreSQL. Never skip a layer or reach backwards.

- **`routes/*.routes.ts`** compose middleware declaratively per endpoint:
  `validate(schema) → requireAuth → requireRole(...roles) → controller.method`, registered in `routes/index.ts`.
- **`controllers/`** only translate HTTP ↔ service calls, no business logic. Every handler wraps its service
  call in try/catch and forwards errors via `next(e)` — there's no `asyncHandler` wrapper, so a missing
  try/catch will produce an unhandled rejection instead of a clean error response.
- **`services/`** hold all business logic, including ownership checks — this is a service-level gate, not
  middleware. `courseService.assertOwnership(courseId, actor)` throws `ApiError.notFound()` if the course
  doesn't exist, `ApiError.forbidden()` unless `actor.id === course.instructorId` or `actor.role === "ADMIN"`;
  called explicitly at the top of update/delete operations.
- **`repositories/`** are thin Prisma wrappers only — no query/business logic belongs anywhere else.
- **`middleware/auth.ts`**: `requireAuth` reads `Authorization: Bearer <token>`, verifies it via `utils/jwt.ts`,
  and attaches `req.user = { id, role }`. `requireRole(...roles)` is a factory returning role-gate middleware.
  `optionalAuth` attaches `req.user` if a valid token is present but never rejects — used on `GET /courses/:id`
  so anonymous browsing still works while logged-in students see their enrollment state.
- **`middleware/error.ts`** is the last middleware in `app.ts`: responds `{status, message}` for `ApiError`
  instances, logs and 500s anything else.
- **`types.ts`** is the single source of truth for the `Role` union (`"ADMIN" | "INSTRUCTOR" | "STUDENT"`) —
  import it from here on both frontend and backend, not from `@prisma/client`.

Adding a new resource follows the same pattern every time: Prisma model → `validators/*.validator.ts` (Zod) →
`repositories/*.repository.ts` (thin Prisma wrapper) → `services/*.service.ts` (business logic + ownership
check if mutable) → `controllers/*.controller.ts` (try/catch → `next`) → `routes/*.routes.ts`, registered in
`routes/index.ts`.

### Data model (`backend/prisma/schema.prisma`)
- `User` (role enum `ADMIN`/`INSTRUCTOR`/`STUDENT`) → owns `Course[]` as instructor, has `Enrollment[]` as student.
- `Course` → `Lesson[]` (cascade delete on course removal), `Enrollment[]`; `published` defaults to `false`.
- `Lesson` — `@@unique([courseId, order])`.
- `Enrollment` — `@@unique([studentId, courseId])`; has `LessonCompletion[]`.
- `LessonCompletion` — `@@unique([enrollmentId, lessonId])`.
- Progress (`completed / total lessons`) is always computed at read time from `LessonCompletion` rows — never
  stored as a column.

### Frontend: React Query + Context, no global store
- **`api/*.api.ts`** — one file per resource, thin Axios wrappers. `api/client.ts` creates the shared Axios
  instance and attaches the JWT from `localStorage["kalvi_token"]` via a request interceptor;
  `apiErrorMessage(err)` extracts a user-facing message from an Axios error response.
- **`queries/*.queries.ts`** — TanStack Query hooks (`useCourses`, `useEnroll`, etc.) wrapping the `api/` layer;
  mutations invalidate the relevant query keys on success (e.g. enrolling invalidates `["courses", courseId]`
  and `["enrollments"]`).
- **`context/`** — `AuthContext` (user/token, persisted to `localStorage`), `ThemeContext` (light/dark,
  persisted + system-aware, applied pre-paint via an inline script in `index.html` to avoid a flash),
  `ToastContext` (bottom-right toast stack).
- **`routes/AppRoutes.tsx`** holds all routes; `routes/ProtectedRoute.tsx` gates by a role array and redirects
  to `/login` or `/`. This mirrors the backend's `requireRole` but is a client-side convenience only, not a
  security boundary — the backend re-checks everything.
- Path shape mirrors the resource: `/courses/:id`, `/courses/:courseId/lessons/:lessonId`, `/teach`,
  `/teach/courses/:id`, `/admin/users`.

### Business rules that must hold
- Only the owning instructor or an ADMIN may mutate a course/lesson (`courseService.assertOwnership`).
- Unpublished courses return 404 (not 403) to non-owners — they don't leak existence.
- Students may only complete lessons in courses they're enrolled in, and only if the course is published.
- Progress is computed, never stored; DB unique constraints prevent duplicate enrollments/completions.
- Every route body is validated with Zod (`middleware/validate.ts`) before it reaches a controller.
- Shared `Role` type comes from `backend/src/types.ts`, not `@prisma/client`.

## Design system (frontend)
Modern 2025 SaaS look — soft elevation, not hard borders. Brand DNA (name, marigold, deep green, kolam dots)
is preserved; the skin (radii, shadows, type, motion) was fully modernized.

**Theming**: CSS variables in [index.css](frontend/src/index.css) (`--c-*`, "R G B" triplets) feed
Tailwind's `rgb(var(--c-x) / <alpha-value>)` colors in [tailwind.config.js](frontend/tailwind.config.js), so
every semantic color (`bg`, `surface`, `surface2`, `border`, `ink`, `muted`, `marigold`, `vermilion`, `board`,
`boardsoft`, `chalk`, `emerald`) is opacity-modifier-friendly and swaps automatically between `:root` and `.dark`.
Dark mode is class-based (`darkMode: "class"`), toggled by `ThemeContext`/`useTheme`, persisted to
`localStorage["kalvi_theme"]`, defaults to system preference, and is applied pre-paint by an inline script in
`index.html` to avoid a flash. Brand-fixed tokens (`board`, `chalk`, `marigold`) stay near-constant across
themes since they're used on intentionally-dark surfaces (navbar glass, hero, buttons) in both modes.

Palette (light values — see `.dark` block in index.css for dark values): bg `#FAF8F4`, surface `#FFFFFF`,
ink `#14231F`, muted `#606E66`, board `#0E3B2E` (near-black-green in dark mode), marigold `#FFB020` (the
**one** vibrant accent — CTAs, active states, progress, focus rings), vermilion `#D84A27` (errors/destructive
only), emerald `#21795C` (secondary accent for gradients/mesh).

Fonts: Bricolage Grotesque (display/headings, variable weight, tight tracking at large sizes), Inter (body/UI),
IBM Plex Mono (eyebrows, data, mono labels). Loaded in `index.html`. Use the `fluid-*` font-size scale
(`text-fluid-sm` … `text-fluid-4xl`, all `clamp()`-based) for anything that should scale with viewport width.

Surfaces: `rounded` scale is 8/12/16/20/28px (`rounded-sm|DEFAULT|lg|xl|2xl`). Cards use `.card`
(rounded-2xl, 1px `border-border`, layered `shadow-card`) and `.card-interactive` (adds hover lift +
`shadow-lift` + marigold border tint). No more 2px hard borders or offset shadows — shadows are soft,
multi-layer, and defined in the `boxShadow` scale (`xs/soft/card/lift/glow/glow-sm/popover`).

Signature: `KolamProgress` dot-row — **never replace with a plain progress bar**. Completed dots get a
radial marigold gradient fill + `shadow-glow-sm` and pop in via `animate-dot-fill`, staggered per dot.

Course identity is image-free: `utils/gradient.ts#courseGradient(title)` derives a deterministic on-brand
duotone gradient (marigold/emerald/board/vermilion combinations) from the course title, used as the
`CourseCard` thumbnail band and avatar-chip background — no uploaded images needed.

Motion: keyframes/utilities in `tailwind.config.js` — `fade-up`, `fade-in`, `pop-in`, `slide-down`,
`slide-in-right`, `toast-in`, `shimmer` (skeletons), `dot-fill`, `float` (hero preview card). All
150–500ms with `ease-smooth` (`cubic-bezier(0.16,1,0.3,1)`) or `ease-spring`; everything is disabled via
the global `prefers-reduced-motion: reduce` block in `index.css`.

Navbar (`components/Navbar.tsx`): sticky `.glass` (backdrop-blur + translucent `bg-bg/75`), animated
pill active-link indicator, `AvatarMenu` dropdown (name/email/role pill/logout), theme toggle, and a
slide-in-from-right mobile drawer. Note: the drawer/overlay must stay siblings of `<header>`, not children —
`backdrop-filter` on an ancestor creates a new containing block for `position: fixed` descendants, which
breaks full-viewport positioning.

Feedback: `ToastProvider` renders bottom-right, slide-up-in, accent-left-edge toasts with an icon chip.
`EmptyState`/`ErrorState` illustrations use `stroke="currentColor"` so they adapt to dark mode automatically;
only the marigold accent dot is a fixed `rgb(var(--c-marigold))`. Skeletons use a shimmer sweep, not a pulse.
