import { Link } from "react-router-dom";
import type { CourseSummary } from "../utils/types";
import { courseGradient } from "../utils/gradient";

export function CourseCard({ course }: { course: CourseSummary }) {
  return (
    <Link to={`/courses/${course.id}`} className="card-interactive group block overflow-hidden">
      <div
        className="relative flex h-28 items-end overflow-hidden p-4"
        style={{ backgroundImage: courseGradient(course.title) }}
      >
        <div
          className="absolute inset-0 opacity-25 transition-transform duration-500 group-hover:scale-110"
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255 / 0.9) 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
          }}
          aria-hidden="true"
        />
        {!course.published && (
          <span className="absolute right-3 top-3 pill bg-black/30 text-chalk backdrop-blur-sm">Draft</span>
        )}
        <span className="eyebrow relative rounded-full bg-black/25 px-2.5 py-1 text-chalk/90 backdrop-blur-sm">
          {course._count.lessons} lessons
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-fluid-lg font-semibold leading-snug text-ink transition-colors group-hover:text-marigold">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{course.description}</p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="font-mono text-xs text-muted">by {course.instructor.name}</span>
          <span className="font-mono text-xs text-muted">{course._count.enrollments} enrolled</span>
        </div>
      </div>
    </Link>
  );
}
