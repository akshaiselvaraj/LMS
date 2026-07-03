# Kalvi LMS — Agent Instructions

## Stack
React 18 + TS + Vite + Tailwind + React Router + Axios + TanStack Query (frontend).
Express + TS, layered: Routes → Controllers → Services → Repositories → Prisma → PostgreSQL (backend).
JWT auth (bcryptjs), Zod validation via `middleware/validate.ts`.

## Rules that must hold
- Business logic lives in **services**; controllers only translate HTTP; repositories only touch Prisma.
- Only owning instructor or ADMIN may mutate a course/lesson (`courseService.assertOwnership`).
- Unpublished courses are hidden from non-owners (404, not 403).
- Students may only complete lessons in enrolled + published courses.
- Progress is computed, never stored. Unique constraints prevent dup enrollments/completions.
- Every route body is validated with Zod before hitting a controller.
- Shared Role type comes from `backend/src/types.ts`, NOT from @prisma/client.

## Design system (frontend)
Palette: ink #14231F, board #0E3B2E, chalk #FCFDFB, mist #EEF2ED, marigold #FFB020, vermilion #E4572E.
Fonts: Bricolage Grotesque (display), Public Sans (body), IBM Plex Mono (eyebrows/data).
Signature: `KolamProgress` dot-row component — use it anywhere progress appears; never add a plain progress bar.
Buttons/cards use 2px ink borders + hard offset shadows (`shadow-slate`), no rounded corners except dots.

## Commands
Backend: `npm run dev` (tsx watch), `npx prisma migrate dev`, `npm run prisma:seed`.
Frontend: `npm run dev` (Vite, proxies /api → :4000), `npm run build`.
