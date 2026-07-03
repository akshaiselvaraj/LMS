import { useCourses } from "../queries/course.queries";
import { CourseCard } from "../components/CourseCard";
import { SkeletonCourseGrid } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { KolamProgress } from "../components/KolamProgress";
import { useAuth } from "../hooks/useAuth";
import { usePageTitle } from "../hooks/usePageTitle";
import { Link } from "react-router-dom";

export function Catalog() {
  usePageTitle("Courses");
  const { data: courses, isLoading, isError, refetch } = useCourses();
  const { user } = useAuth();

  return (
    <>
      <section
        className="relative overflow-hidden"
        style={{ backgroundImage: "linear-gradient(160deg, rgb(var(--hero-from)) 0%, rgb(var(--hero-to)) 100%)" }}
      >
        <div className="absolute inset-0 bg-mesh" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="eyebrow !text-marigold">கல்வி · noun · learning</p>
            <h1 className="mt-4 max-w-xl font-display text-fluid-4xl font-extrabold leading-[1.05] tracking-tight text-chalk">
              Every lesson you finish
              <br />
              <span className="text-marigold">leaves a dot on the board.</span>
            </h1>
            <p className="mt-5 max-w-md text-fluid-base text-chalk/70">
              Kalvi is a small, honest learning platform. Enroll in a course, work through the
              lessons in order, and watch your kolam of progress fill in.
            </p>
            {!user && (
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/register" className="btn-primary">Start learning free</Link>
                <Link to="/login" className="btn border border-chalk/25 bg-transparent text-chalk hover:-translate-y-0.5 hover:border-chalk/50">
                  I have an account
                </Link>
              </div>
            )}
            <div className="mt-10 flex gap-2" aria-hidden="true">
              {[1, 1, 1, 1, 0, 0, 0, 0, 0].map((on, i) => (
                <span
                  key={i}
                  className={"h-2.5 w-2.5 rounded-full transition-all " + (on ? "shadow-glow-sm" : "ring-1 ring-inset ring-chalk/25")}
                  style={on ? { backgroundImage: "radial-gradient(circle at 32% 28%, rgb(var(--c-marigold)) 0%, rgb(var(--c-marigold) / 0.78) 100%)" } : undefined}
                />
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <div className="animate-float rounded-2xl border border-chalk/10 bg-chalk/10 p-6 shadow-lift backdrop-blur-xl">
              <p className="eyebrow !text-chalk/60">Continue learning</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-chalk">Intro to Tamil Kolam Art</h3>
              <p className="mt-1 text-sm text-chalk/60">Lesson 4 of 9 · Pattern symmetry</p>
              <div className="mt-5">
                <KolamProgress total={9} completed={4} onDark />
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-chalk/10 pt-4">
                <span className="pill bg-chalk/10 text-chalk/70">44% complete</span>
                <span className="font-mono text-xs text-marigold">Resume →</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-7 flex items-baseline justify-between">
          <h2 className="font-display text-fluid-2xl font-bold tracking-tight text-ink">Open courses</h2>
          {courses && <span className="font-mono text-xs text-muted">{courses.length} available</span>}
        </div>
        {isLoading && <SkeletonCourseGrid />}
        {isError && (
          <ErrorState message="Couldn't load courses. Is the backend running on port 4000?">
            <button className="btn-primary" onClick={() => refetch()}>Try again</button>
          </ErrorState>
        )}
        {courses && courses.length === 0 && (
          <EmptyState variant="courses" title="No courses published yet" subtitle="Instructors: create one from the Teach tab.">
            {!user && <Link to="/register" className="btn-primary">Join as an instructor</Link>}
          </EmptyState>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses?.map((c, i) => (
            <div key={c.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms` }}>
              <CourseCard course={c} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
