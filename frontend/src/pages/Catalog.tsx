import { useCourses } from "../queries/course.queries";
import { CourseCard } from "../components/CourseCard";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom";

export function Catalog() {
  const { data: courses, isLoading, isError } = useCourses();
  const { user } = useAuth();

  return (
    <>
      {/* Chalkboard hero */}
      <section className="bg-board text-chalk">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="eyebrow text-marigold">கல்வி · noun · learning</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            Every lesson you finish
            <br />
            <span className="text-marigold">leaves a dot on the board.</span>
          </h1>
          <p className="mt-5 max-w-xl text-chalkdim">
            Kalvi is a small, honest learning platform. Enroll in a course, work through the
            lessons in order, and watch your kolam of progress fill in.
          </p>
          {!user && (
            <div className="mt-8 flex gap-3">
              <Link to="/register" className="btn-primary">Start learning free</Link>
              <Link to="/login" className="btn bg-transparent text-chalk border-chalkdim hover:border-chalk shadow-none">
                I have an account
              </Link>
            </div>
          )}
          {/* decorative kolam row */}
          <div className="mt-10 flex gap-2" aria-hidden="true">
            {[1,1,1,1,0,0,0,0,0].map((on, i) => (
              <span key={i} className={"h-2.5 w-2.5 rounded-full " + (on ? "bg-marigold" : "border border-chalkdim/50")} />
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold">Open courses</h2>
          {courses && <span className="font-mono text-xs text-khaki">{courses.length} available</span>}
        </div>
        {isLoading && <Spinner label="Fetching courses" />}
        {isError && <ErrorNote message="Couldn't load courses. Is the backend running on port 4000?" />}
        {courses && courses.length === 0 && (
          <div className="card p-8 text-center">
            <p className="font-display text-lg font-semibold">No courses published yet</p>
            <p className="mt-1 text-sm text-khaki">Instructors: create one from the Teach tab.</p>
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses?.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
      </main>
    </>
  );
}
