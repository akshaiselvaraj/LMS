import { Link } from "react-router-dom";
import type { CourseSummary } from "../utils/types";

export function CourseCard({ course }: { course: CourseSummary }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      className="card group block p-5 transition-transform duration-150 hover:-translate-y-0.5"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="eyebrow text-khaki">{course._count.lessons} lessons</span>
        {!course.published && (
          <span className="border-2 border-vermilion px-2 py-0.5 font-mono text-[10px] uppercase text-vermilion">Draft</span>
        )}
      </div>
      <h3 className="font-display text-xl font-semibold leading-snug group-hover:underline decoration-marigold decoration-4 underline-offset-4">
        {course.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-ink/70">{course.description}</p>
      <div className="mt-4 flex items-center justify-between border-t-2 border-ink/10 pt-3">
        <span className="font-mono text-xs text-khaki">by {course.instructor.name}</span>
        <span className="font-mono text-xs text-khaki">{course._count.enrollments} enrolled</span>
      </div>
    </Link>
  );
}
