import { Link, useParams, useNavigate } from "react-router-dom";
import { useCourse } from "../queries/course.queries";
import { useCourseProgress, useEnroll } from "../queries/enrollment.queries";
import { KolamProgress } from "../components/KolamProgress";
import { SkeletonCourseDetail } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { ErrorNote } from "../components/ErrorNote";
import { useAuth } from "../hooks/useAuth";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { apiErrorMessage } from "../api/client";

export function CourseDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { data: course, isLoading, isError } = useCourse(id);
  const isStudent = user?.role === "STUDENT";
  const { data: progress } = useCourseProgress(id, isStudent && !!course?.enrolled);
  const enroll = useEnroll(id);

  usePageTitle(course?.title ?? "Course");

  if (isLoading) return <main className="mx-auto max-w-3xl px-4 py-12"><SkeletonCourseDetail /></main>;
  if (isError || !course) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <ErrorState title="Course not found" message="This course may be unpublished or no longer exists.">
          <Link to="/" className="btn-primary">Back to catalog</Link>
        </ErrorState>
      </main>
    );
  }

  const completedIds = new Set(progress?.completedLessonIds ?? []);
  const firstIncomplete = course.lessons.find(l => !completedIds.has(l.id));

  function onEnroll() {
    enroll.mutate(undefined, {
      onSuccess: () => showToast(`Enrolled in ${course!.title}`),
      onError: (err) => showToast(apiErrorMessage(err), "error"),
    });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="eyebrow">Course · by {course.instructor.name}</p>
      <h1 className="mt-2 font-display text-fluid-3xl font-extrabold leading-tight tracking-tight text-ink">{course.title}</h1>
      <p className="mt-4 max-w-[68ch] text-fluid-base text-muted">{course.description}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {isStudent && course.enrolled && (
          <KolamProgress total={course.lessons.length} completed={completedIds.size} size="lg" />
        )}
        {isStudent && !course.enrolled && (
          <button className="btn-primary" onClick={onEnroll} disabled={enroll.isPending}>
            {enroll.isPending ? "Enrolling…" : "Enroll in this course"}
          </button>
        )}
        {isStudent && course.enrolled && firstIncomplete && (
          <Link to={`/courses/${course.id}/lessons/${firstIncomplete.id}`} className="btn-primary">
            Continue → {firstIncomplete.title}
          </Link>
        )}
        {!user && <Link to="/login" className="btn-primary">Log in to enroll</Link>}
        {course.isOwner && (
          <button className="btn-dark" onClick={() => navigate(`/teach/courses/${course.id}`)}>Edit course</button>
        )}
      </div>
      {enroll.isError && <div className="mt-4"><ErrorNote message={apiErrorMessage(enroll.error)} /></div>}

      <section className="mt-10">
        <h2 className="eyebrow">Syllabus · {course.lessons.length} lessons</h2>
        <ol className="card mt-3 divide-y divide-border">
          {course.lessons.map(lesson => {
            const done = completedIds.has(lesson.id);
            const canOpen = isStudent && course.enrolled;
            const row = (
              <div className="flex items-center gap-4 px-5 py-4">
                <span
                  className={
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all duration-300 " +
                    (done ? "animate-dot-fill bg-marigold text-ink shadow-glow-sm" : "ring-1 ring-inset ring-ink/20 text-transparent")
                  }
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span className="font-mono text-xs text-muted">{String(lesson.order).padStart(2, "0")}</span>
                <span className={"font-medium " + (done ? "text-muted line-through decoration-2" : "text-ink")}>{lesson.title}</span>
              </div>
            );
            return (
              <li key={lesson.id}>
                {canOpen ? (
                  <Link to={`/courses/${course.id}/lessons/${lesson.id}`} className="block transition-colors duration-150 hover:bg-surface2">{row}</Link>
                ) : row}
              </li>
            );
          })}
          {course.lessons.length === 0 && (
            <li className="px-5 py-6 text-sm text-muted">No lessons yet — check back soon.</li>
          )}
        </ol>
      </section>
    </main>
  );
}
