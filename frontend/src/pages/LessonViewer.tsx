import { Link, useNavigate, useParams } from "react-router-dom";
import { useCourse, useLesson } from "../queries/course.queries";
import { useCompleteLesson, useCourseProgress } from "../queries/enrollment.queries";
import { KolamProgress } from "../components/KolamProgress";
import { SkeletonLesson } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { ErrorNote } from "../components/ErrorNote";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { apiErrorMessage } from "../api/client";

export function LessonViewer() {
  const { courseId = "", lessonId = "" } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { data: course } = useCourse(courseId);
  const { data: lesson, isLoading, isError } = useLesson(lessonId);
  const { data: progress } = useCourseProgress(courseId, true);
  const complete = useCompleteLesson(courseId);

  usePageTitle(lesson?.title ?? "Lesson");

  if (isLoading) return <main className="mx-auto max-w-3xl px-4 py-12"><SkeletonLesson /></main>;
  if (isError || !lesson) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <ErrorState title="Lesson not found" message="This lesson may have been removed.">
          <Link to={`/courses/${courseId}`} className="btn-primary">Back to course</Link>
        </ErrorState>
      </main>
    );
  }

  const completedIds = new Set(progress?.completedLessonIds ?? []);
  const isDone = completedIds.has(lesson.id);
  const lessons = course?.lessons ?? [];
  const idx = lessons.findIndex(l => l.id === lesson.id);
  const next = idx >= 0 ? lessons[idx + 1] : undefined;
  const prev = idx > 0 ? lessons[idx - 1] : undefined;

  function onComplete() {
    complete.mutate(lesson!.id, {
      onSuccess: () => showToast(`"${lesson!.title}" marked complete`),
      onError: (err) => showToast(apiErrorMessage(err), "error"),
    });
  }

  return (
    <>
      <main className="mx-auto max-w-3xl px-4 pb-40 pt-12 sm:px-6">
        <Link to={`/courses/${courseId}`} className="eyebrow transition-colors hover:text-ink">← {course?.title ?? "Back to course"}</Link>

        <article className="card mt-4 p-6 sm:p-10">
          <div className="flex items-center gap-3">
            <p className="eyebrow">Lesson {String(lesson.order).padStart(2, "0")}</p>
            {isDone && <span className="pill-accent">Complete</span>}
          </div>
          <h1 className="mt-2 font-display text-fluid-2xl font-extrabold tracking-tight text-ink">{lesson.title}</h1>
          <div className="mt-7 max-w-[68ch] whitespace-pre-wrap font-body text-[16px] leading-8 text-ink/85">
            {lesson.content}
          </div>
        </article>

        {complete.isError && <div className="mt-4"><ErrorNote message={apiErrorMessage(complete.error)} /></div>}
      </main>

      <div className="glass fixed inset-x-0 bottom-0 z-30 border-t border-border shadow-lift">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <KolamProgress total={lessons.length} completed={completedIds.size} />
          <div className="flex flex-wrap gap-2">
            {prev && (
              <button className="btn-ghost" onClick={() => navigate(`/courses/${courseId}/lessons/${prev.id}`)}>← Prev</button>
            )}
            {!isDone ? (
              <button className="btn-primary" onClick={onComplete} disabled={complete.isPending}>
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
      </div>
    </>
  );
}
