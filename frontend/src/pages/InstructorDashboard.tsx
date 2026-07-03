import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useMyCourses, useCreateCourse } from "../queries/course.queries";
import { Spinner } from "../components/Spinner";
import { ErrorNote } from "../components/ErrorNote";
import { apiErrorMessage } from "../api/client";

export function InstructorDashboard() {
  const { data: courses, isLoading, isError } = useMyCourses();
  const createCourse = useCreateCourse();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function onCreate(e: FormEvent) {
    e.preventDefault();
    createCourse.mutate(
      { title, description },
      { onSuccess: () => { setTitle(""); setDescription(""); setShowForm(false); } }
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-khaki">Instructor desk</p>
          <h1 className="mt-1 font-display text-4xl font-extrabold">Your courses</h1>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(v => !v)}>
          {showForm ? "Close" : "+ New course"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={onCreate} className="card mt-6 space-y-4 p-6">
          {createCourse.isError && <ErrorNote message={apiErrorMessage(createCourse.error)} />}
          <label className="block">
            <span className="eyebrow text-ink/60">Title</span>
            <input className="field mt-1" value={title} onChange={e => setTitle(e.target.value)} required minLength={3} autoFocus />
          </label>
          <label className="block">
            <span className="eyebrow text-ink/60">Description (10+ characters)</span>
            <textarea className="field mt-1 min-h-24" value={description} onChange={e => setDescription(e.target.value)} required minLength={10} />
          </label>
          <button className="btn-primary" disabled={createCourse.isPending}>
            {createCourse.isPending ? "Creating…" : "Create course"}
          </button>
        </form>
      )}

      {isLoading && <Spinner label="Fetching your courses" />}
      {isError && <ErrorNote message="Couldn't load courses." />}

      {courses && courses.length === 0 && !showForm && (
        <div className="card mt-8 p-8 text-center">
          <p className="font-display text-lg font-semibold">Nothing on the board yet</p>
          <p className="mt-1 text-sm text-khaki">Create your first course — it starts as a draft only you can see.</p>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {courses?.map(c => (
          <Link key={c.id} to={`/teach/courses/${c.id}`} className="card block p-6 transition-transform hover:-translate-y-0.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">{c.title}</h2>
              <span className={
                "border-2 px-3 py-1 font-mono text-xs uppercase " +
                (c.published ? "border-ink bg-marigold" : "border-vermilion text-vermilion")
              }>
                {c.published ? "Published" : "Draft"}
              </span>
            </div>
            <div className="mt-3 flex gap-6 font-mono text-xs text-khaki">
              <span>{c._count.lessons} lessons</span>
              <span>{c._count.enrollments} enrolled</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
