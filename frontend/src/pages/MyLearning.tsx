import { Link } from "react-router-dom";
import { useMyEnrollments } from "../queries/enrollment.queries";
import { KolamProgress } from "../components/KolamProgress";
import { SkeletonRowList } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { useAuth } from "../hooks/useAuth";
import { usePageTitle } from "../hooks/usePageTitle";

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="card p-5">
      <p className="eyebrow">{label}</p>
      <p className="mt-2 font-display text-fluid-2xl font-extrabold tracking-tight text-ink">{value}</p>
    </div>
  );
}

export function MyLearning() {
  usePageTitle("My learning");
  const { user } = useAuth();
  const { data, isLoading, isError, refetch } = useMyEnrollments();

  const totalCourses = data?.length ?? 0;
  const lessonsDone = data?.reduce((sum, e) => sum + e.completedLessons, 0) ?? 0;
  const totalLessons = data?.reduce((sum, e) => sum + e.totalLessons, 0) ?? 0;
  const completionRate = totalLessons > 0 ? Math.round((lessonsDone / totalLessons) * 100) : 0;

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="eyebrow">Student desk</p>
      <h1 className="mt-1 font-display text-fluid-3xl font-extrabold tracking-tight text-ink">{user?.name.split(" ")[0]}'s learning</h1>

      {data && data.length > 0 && (
        <div className="mt-7 grid grid-cols-3 gap-4">
          <StatCard label="Courses" value={String(totalCourses)} />
          <StatCard label="Lessons done" value={String(lessonsDone)} />
          <StatCard label="Completion" value={`${completionRate}%`} />
        </div>
      )}

      {isLoading && <div className="mt-8"><SkeletonRowList /></div>}
      {isError && (
        <div className="mt-8">
          <ErrorState message="Couldn't load your enrollments.">
            <button className="btn-primary" onClick={() => refetch()}>Try again</button>
          </ErrorState>
        </div>
      )}

      {data && data.length === 0 && (
        <div className="mt-8">
          <EmptyState variant="learning" title="Your board is empty" subtitle="Enroll in a course and your first dot appears here.">
            <Link to="/" className="btn-primary">Browse courses</Link>
          </EmptyState>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {data?.map((e, i) => (
          <Link key={e.id} to={`/courses/${e.course.id}`} className="card-interactive block animate-fade-up p-6" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-ink">{e.course.title}</h2>
                <p className="mt-1 font-mono text-xs text-muted">by {e.course.instructor.name}</p>
              </div>
              <span className={e.progress === 100 ? "pill-accent" : "pill-muted"}>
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
