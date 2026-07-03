import { Link } from "react-router-dom";
import { useMyEnrollments } from "../queries/enrollment.queries";
import { KolamProgress } from "../components/KolamProgress";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";
import { useAuth } from "../hooks/useAuth";

export function MyLearning() {
  const { user } = useAuth();
  const { data, isLoading, isError } = useMyEnrollments();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <p className="eyebrow text-khaki">Student desk</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold">{user?.name.split(" ")[0]}'s learning</h1>

      {isLoading && <Spinner label="Fetching your courses" />}
      {isError && <ErrorNote message="Couldn't load your enrollments." />}

      {data && data.length === 0 && (
        <div className="card mt-8 p-8 text-center">
          <p className="font-display text-lg font-semibold">Your board is empty</p>
          <p className="mt-1 text-sm text-khaki">Enroll in a course and your first dot appears here.</p>
          <Link to="/" className="btn-primary mt-4">Browse courses</Link>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {data?.map(e => (
          <Link key={e.id} to={`/courses/${e.course.id}`} className="card block p-6 transition-transform hover:-translate-y-0.5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold">{e.course.title}</h2>
                <p className="mt-1 font-mono text-xs text-khaki">by {e.course.instructor.name}</p>
              </div>
              <span className={
                "border-2 px-3 py-1 font-mono text-xs " +
                (e.progress === 100 ? "border-ink bg-marigold" : "border-ink/30 text-khaki")
              }>
                {e.progress === 100 ? "Complete" : `${e.progress}%`}
              </span>
            </div>
            <div className="mt-4">
              <KolamProgress total={e.totalLessons} completed={e.completedLessons} />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
