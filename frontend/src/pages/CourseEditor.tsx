import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { useCourse, useUpdateCourse, useAddLesson, useDeleteLesson } from "../queries/course.queries";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";
import { apiErrorMessage } from "../api/client";

export function CourseEditor() {
  const { id = "" } = useParams();
  const { data: course, isLoading } = useCourse(id);
  const update = useUpdateCourse(id);
  const addLesson = useAddLesson(id);
  const deleteLesson = useDeleteLesson(id);

  const [lesson, setLesson] = useState({ title: "", content: "" });

  if (isLoading) return <Spinner label="Opening editor" />;
  if (!course) return <main className="mx-auto max-w-3xl px-4 py-12"><ErrorNote message="Course not found." /></main>;

  function onAddLesson(e: FormEvent) {
    e.preventDefault();
    addLesson.mutate(
      { ...lesson, order: (course?.lessons.length ?? 0) + 1 },
      { onSuccess: () => setLesson({ title: "", content: "" }) }
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <Link to="/teach" className="eyebrow text-khaki hover:text-ink">← Your courses</Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-extrabold">{course.title}</h1>
        <button
          className={course.published ? "btn-ghost" : "btn-primary"}
          onClick={() => update.mutate({ published: !course.published })}
          disabled={update.isPending}
        >
          {update.isPending ? "Saving…" : course.published ? "Unpublish" : "Publish course"}
        </button>
      </div>
      <p className="mt-2 text-sm text-khaki">
        {course.published
          ? "Live — students can find and enroll in this course."
          : "Draft — only you can see this course."}
      </p>
      {update.isError && <div className="mt-3"><ErrorNote message={apiErrorMessage(update.error)} /></div>}

      <section className="mt-10">
        <h2 className="eyebrow text-ink/60">Lessons · {course.lessons.length}</h2>
        <ol className="mt-3 divide-y-2 divide-ink/10 border-2 border-ink bg-chalk shadow-slate">
          {course.lessons.map(l => (
            <li key={l.id} className="flex items-center justify-between gap-4 px-5 py-3">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-khaki">{String(l.order).padStart(2, "0")}</span>
                <span className="font-medium">{l.title}</span>
              </div>
              <button
                className="font-mono text-xs uppercase text-vermilion hover:underline"
                onClick={() => { if (confirm(`Delete "${l.title}"?`)) deleteLesson.mutate(l.id); }}
              >
                Delete
              </button>
            </li>
          ))}
          {course.lessons.length === 0 && <li className="px-5 py-6 text-sm text-khaki">No lessons yet — add the first one below.</li>}
        </ol>
      </section>

      <form onSubmit={onAddLesson} className="card mt-8 space-y-4 p-6">
        <h2 className="font-display text-lg font-semibold">Add lesson {String(course.lessons.length + 1).padStart(2, "0")}</h2>
        {addLesson.isError && <ErrorNote message={apiErrorMessage(addLesson.error)} />}
        <label className="block">
          <span className="eyebrow text-ink/60">Title</span>
          <input className="field mt-1" value={lesson.title} onChange={e => setLesson({ ...lesson, title: e.target.value })} required minLength={3} />
        </label>
        <label className="block">
          <span className="eyebrow text-ink/60">Content</span>
          <textarea className="field mt-1 min-h-32" value={lesson.content} onChange={e => setLesson({ ...lesson, content: e.target.value })} required />
        </label>
        <button className="btn-primary" disabled={addLesson.isPending}>
          {addLesson.isPending ? "Adding…" : "Add lesson"}
        </button>
      </form>
    </main>
  );
}
