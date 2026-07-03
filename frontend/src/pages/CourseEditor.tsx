import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { useCourse, useUpdateCourse, useAddLesson, useDeleteLesson } from "../queries/course.queries";
import { SkeletonCourseDetail } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { ErrorNote } from "../components/ErrorNote";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { apiErrorMessage } from "../api/client";
import { validateLessonTitle, validateLessonContent } from "../utils/validation";

export function CourseEditor() {
  const { id = "" } = useParams();
  const { showToast } = useToast();
  const { data: course, isLoading, isError } = useCourse(id);
  const update = useUpdateCourse(id);
  const addLesson = useAddLesson(id);
  const deleteLesson = useDeleteLesson(id);

  const [lesson, setLesson] = useState({ title: "", content: "" });
  const [touched, setTouched] = useState<{ title?: boolean; content?: boolean }>({});

  usePageTitle(course?.title ?? "Course editor");

  if (isLoading) return <main className="mx-auto max-w-3xl px-4 py-12"><SkeletonCourseDetail /></main>;
  if (isError || !course) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <ErrorState title="Course not found" message="This course may no longer exist.">
          <Link to="/teach" className="btn-primary">Back to your courses</Link>
        </ErrorState>
      </main>
    );
  }

  const titleError = validateLessonTitle(lesson.title);
  const contentError = validateLessonContent(lesson.content);

  function onAddLesson(e: FormEvent) {
    e.preventDefault();
    setTouched({ title: true, content: true });
    if (titleError || contentError) return;
    addLesson.mutate(
      { ...lesson, order: (course?.lessons.length ?? 0) + 1 },
      {
        onSuccess: () => {
          setLesson({ title: "", content: "" });
          setTouched({});
          showToast(`Lesson "${lesson.title}" added`);
        },
      }
    );
  }

  function onDeleteLesson(lessonId: string, lessonTitle: string) {
    if (!confirm(`Delete "${lessonTitle}"?`)) return;
    deleteLesson.mutate(lessonId, {
      onSuccess: () => showToast(`Lesson "${lessonTitle}" deleted`),
      onError: (err) => showToast(apiErrorMessage(err), "error"),
    });
  }

  function onTogglePublish() {
    const willPublish = !course!.published;
    update.mutate(
      { published: willPublish },
      { onSuccess: () => showToast(willPublish ? "Course published" : "Course unpublished") }
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link to="/teach" className="eyebrow transition-colors hover:text-ink">← Your courses</Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-fluid-2xl font-extrabold tracking-tight text-ink">{course.title}</h1>
        <button
          className={course.published ? "btn-ghost" : "btn-primary"}
          onClick={onTogglePublish}
          disabled={update.isPending}
        >
          {update.isPending ? "Saving…" : course.published ? "Unpublish" : "Publish course"}
        </button>
      </div>
      <p className="mt-2 text-sm text-muted">
        {course.published
          ? "Live — students can find and enroll in this course."
          : "Draft — only you can see this course."}
      </p>
      {update.isError && <div className="mt-3"><ErrorNote message={apiErrorMessage(update.error)} /></div>}

      <section className="mt-10">
        <h2 className="eyebrow">Lessons · {course.lessons.length}</h2>
        <ol className="card mt-3 divide-y divide-border">
          {course.lessons.map(l => (
            <li key={l.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-muted">{String(l.order).padStart(2, "0")}</span>
                <span className="font-medium text-ink">{l.title}</span>
              </div>
              <button
                className="font-mono text-xs uppercase text-vermilion transition-opacity hover:opacity-70"
                onClick={() => onDeleteLesson(l.id, l.title)}
                disabled={deleteLesson.isPending}
              >
                Delete
              </button>
            </li>
          ))}
          {course.lessons.length === 0 && <li className="px-5 py-6 text-sm text-muted">No lessons yet — add the first one below.</li>}
        </ol>
      </section>

      <form onSubmit={onAddLesson} noValidate className="card mt-8 space-y-4 p-6">
        <h2 className="font-display text-lg font-semibold text-ink">Add lesson {String(course.lessons.length + 1).padStart(2, "0")}</h2>
        {addLesson.isError && <ErrorNote message={apiErrorMessage(addLesson.error)} />}
        <label className="block">
          <span className="eyebrow">Title</span>
          <input
            className={"field mt-1.5 " + (touched.title && titleError ? "field-invalid" : "")}
            value={lesson.title}
            onChange={e => setLesson({ ...lesson, title: e.target.value })}
            onBlur={() => setTouched(t => ({ ...t, title: true }))}
            aria-invalid={touched.title && !!titleError}
            required
          />
          {touched.title && titleError && <p className="field-error">{titleError}</p>}
        </label>
        <label className="block">
          <span className="eyebrow">Content</span>
          <textarea
            className={"field mt-1.5 min-h-32 " + (touched.content && contentError ? "field-invalid" : "")}
            value={lesson.content}
            onChange={e => setLesson({ ...lesson, content: e.target.value })}
            onBlur={() => setTouched(t => ({ ...t, content: true }))}
            aria-invalid={touched.content && !!contentError}
            required
          />
          {touched.content && contentError && <p className="field-error">{contentError}</p>}
        </label>
        <button className="btn-primary" disabled={addLesson.isPending}>
          {addLesson.isPending ? "Adding…" : "Add lesson"}
        </button>
      </form>
    </main>
  );
}
