import { Link, useNavigate, useParams } from "react-router-dom";
import { useCourse, useLesson } from "../queries/course.queries";
import { useCompleteLesson, useCourseProgress } from "../queries/enrollment.queries";
import { KolamProgress } from "../components/KolamProgress";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";
import { apiErrorMessage } from "../api/client";

export function LessonViewer() {
  const { courseId = "", lessonId = "" } = useParams();
  const navigate = useNavigate();
  const { data: course } = useCourse(courseId);
  const { data: lesson, isLoading, isError } = useLesson(lessonId);
  const { data: progress } = useCourseProgress(courseId, true);
  const complete = useCompleteLesson(courseId);

  if (isLoading) return <Spinner label="Opening lesson" />;
  if (isError || !lesson) return <main className="mx-auto max-w-3xl px-4 py-12"><ErrorNote message="Lesson not found." /></main>;

  const completedIds = new Set(progress?.completedLessonIds ?? []);
  const isDone = completedIds.has(lesson.id);
  const lessons = course?.lessons ?? [];
  const idx = lessons.findIndex(l => l.id === lesson.id);
  const next = idx >= 0 ? lessons[idx + 1] : undefined;
  const prev = idx > 0 ? lessons[idx - 1] : undefined;

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link to={`/courses/${courseId}`} className="eyebrow text-khaki hover:text-ink">← {course?.title ?? "Back to course"}</Link>

      <article className="card mt-4 p-8">
        <p className="eyebrow text-khaki">Lesson {String(lesson.order).padStart(2, "0")}</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold">{lesson.title}</h1>
        <div className="prose mt-6 whitespace-pre-wrap text-[15px] leading-7 text-ink/85">{lesson.content}</div>
      </article>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <KolamProgress total={lessons.length} completed={completedIds.size} />
        <div className="flex gap-2">
          {prev && (
            <button className="btn-ghost" onClick={() => navigate(`/courses/${courseId}/lessons/${prev.id}`)}>← Prev</button>
          )}
          {!isDone ? (
            <button className="btn-primary" onClick={() => complete.mutate(lesson.id)} disabled={complete.isPending}>
              {complete.isPending ? "Saving…" : "Mark lesson complete"}
            </button>
          ) : next ? (
            <button className="btn-primary" onClick={() => navigate(`/courses/${courseId}/lessons/${next.id}`)}>
              Next lesson →
            </button>
          ) : (
            <Link to="/my-learning" className="btn-primary">Course complete · My learning →</Link>
          )}
        </div>
      </div>
      {complete.isError && <div className="mt-4"><ErrorNote message={apiErrorMessage(complete.error)} /></div>}
    </main>
  );
}
