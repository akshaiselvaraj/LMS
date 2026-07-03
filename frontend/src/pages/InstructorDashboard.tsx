import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useMyCourses, useCreateCourse } from "../queries/course.queries";
import { SkeletonCards } from "../components/Skeleton";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { ErrorNote } from "../components/ErrorNote";
import { usePageTitle } from "../hooks/usePageTitle";
import { useToast } from "../hooks/useToast";
import { apiErrorMessage } from "../api/client";
import { validateCourseTitle, validateCourseDescription } from "../utils/validation";

export function InstructorDashboard() {
  usePageTitle("Your courses");
  const { showToast } = useToast();
  const { data: courses, isLoading, isError, refetch } = useMyCourses();
  const createCourse = useCreateCourse();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [touched, setTouched] = useState<{ title?: boolean; description?: boolean }>({});

  const titleError = validateCourseTitle(title);
  const descriptionError = validateCourseDescription(description);

  function onCreate(e: FormEvent) {
    e.preventDefault();
    setTouched({ title: true, description: true });
    if (titleError || descriptionError) return;
    createCourse.mutate(
      { title, description },
      {
        onSuccess: () => {
          setTitle(""); setDescription(""); setShowForm(false); setTouched({});
          showToast("Course created as a draft");
        },
      }
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Instructor desk</p>
          <h1 className="mt-1 font-display text-fluid-3xl font-extrabold tracking-tight text-ink">Your courses</h1>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(v => !v)}>
          {showForm ? "Close" : "+ New course"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={onCreate} noValidate className="card mt-6 animate-fade-up space-y-4 p-6">
          {createCourse.isError && <ErrorNote message={apiErrorMessage(createCourse.error)} />}
          <label className="block">
            <span className="eyebrow">Title</span>
            <input
              className={"field mt-1.5 " + (touched.title && titleError ? "field-invalid" : "")}
              value={title}
              onChange={e => setTitle(e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, title: true }))}
              aria-invalid={touched.title && !!titleError}
              required
              autoFocus
            />
            {touched.title && titleError && <p className="field-error">{titleError}</p>}
          </label>
          <label className="block">
            <span className="eyebrow">Description (10+ characters)</span>
            <textarea
              className={"field mt-1.5 min-h-24 " + (touched.description && descriptionError ? "field-invalid" : "")}
              value={description}
              onChange={e => setDescription(e.target.value)}
              onBlur={() => setTouched(t => ({ ...t, description: true }))}
              aria-invalid={touched.description && !!descriptionError}
              required
            />
            {touched.description && descriptionError && <p className="field-error">{descriptionError}</p>}
          </label>
          <button className="btn-primary" disabled={createCourse.isPending}>
            {createCourse.isPending ? "Creating…" : "Create course"}
          </button>
        </form>
      )}

      {isLoading && <div className="mt-8"><SkeletonCards /></div>}
      {isError && (
        <div className="mt-8">
          <ErrorState message="Couldn't load courses.">
            <button className="btn-primary" onClick={() => refetch()}>Try again</button>
          </ErrorState>
        </div>
      )}

      {courses && courses.length === 0 && !showForm && (
        <div className="mt-8">
          <EmptyState variant="courses" title="Nothing on the board yet" subtitle="Create your first course — it starts as a draft only you can see.">
            <button className="btn-primary" onClick={() => setShowForm(true)}>+ New course</button>
          </EmptyState>
        </div>
      )}

      <div className="mt-8 space-y-4">
        {courses?.map((c, i) => (
          <Link key={c.id} to={`/teach/courses/${c.id}`} className="card-interactive block animate-fade-up p-6" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-ink">{c.title}</h2>
              <span className={c.published ? "pill-accent" : "pill-danger"}>
                {c.published ? "Published" : "Draft"}
              </span>
            </div>
            <div className="mt-3 flex gap-6 font-mono text-xs text-muted">
              <span>{c._count.lessons} lessons</span>
              <span>{c._count.enrollments} enrolled</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
