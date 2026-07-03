import { Link, useParams, useNavigate } from "react-router-dom";
import { useCourse } from "../queries/course.queries";
import { useCourseProgress, useEnroll } from "../queries/enrollment.queries";
import { KolamProgress } from "../components/KolamProgress";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";
import { useAuth } from "../hooks/useAuth";
import { apiErrorMessage } from "../api/client";

export function CourseDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: course, isLoading, isError } = useCourse(id);
  const isStudent = user?.role === "STUDENT";
  const { data: progress } = useCourseProgress(id, isStudent && !!course?.enrolled);
  const enroll = useEnroll(id);

  if (isLoading) return <Spinner label="Opening course" />;
  if (isError || !course) return <main className="mx-auto max-w-3xl px-4 py-12"><ErrorNote message="Course not found." /></main>;

  const completedIds = new Set(progress?.completedLessonIds ?? []);
  const firstIncomplete = course.lessons.find(l => !completedIds.has(l.id));

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <p className="eyebrow text-khaki">Course · by {course.instructor.name}</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold leading-tight">{course.title}</h1>
      <p className="mt-4 text-ink/75">{course.description}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        {isStudent && course.enrolled && (
          <KolamProgress total={course.lessons.length} completed={completedIds.size} />
        )}
        {isStudent && !course.enrolled && (
          <button className="btn-primary" onClick={() => enroll.mutate()} disabled={enroll.isPending}>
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
        <h2 className="eyebrow text-ink/60">Syllabus · {course.lessons.length} lessons</h2>
        <ol className="mt-3 divide-y-2 divide-ink/10 border-2 border-ink bg-chalk shadow-slate">
          {course.lessons.map(lesson => {
            const done = completedIds.has(lesson.id);
            const canOpen = isStudent && course.enrolled;
            const row = (
              <div className="flex items-center gap-4 px-5 py-4">
                <span
                  className={
                    "inline-block h-4 w-4 shrink-0 rounded-full border-2 " +
                    (done ? "border-ink bg-marigold" : "border-ink/30")
                  }
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-khaki">{String(lesson.order).padStart(2, "0")}</span>
                <span className={"font-medium " + (done ? "text-ink/50 line-through decoration-2" : "")}>{lesson.title}</span>
              </div>
            );
            return (
              <li key={lesson.id}>
                {canOpen ? (
                  <Link to={`/courses/${course.id}/lessons/${lesson.id}`} className="block hover:bg-mist">{row}</Link>
                ) : row}
              </li>
            );
          })}
          {course.lessons.length === 0 && (
            <li className="px-5 py-6 text-sm text-khaki">No lessons yet — check back soon.</li>
          )}
        </ol>
      </section>
    </main>
  );
}
