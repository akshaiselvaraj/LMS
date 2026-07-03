export type Role = "ADMIN" | "INSTRUCTOR" | "STUDENT";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface CourseSummary {
  id: string;
  title: string;
  description: string;
  published: boolean;
  createdAt: string;
  instructor: { id: string; name: string };
  _count: { lessons: number; enrollments: number };
}

export interface LessonSummary {
  id: string;
  title: string;
  order: number;
}

export interface CourseDetail extends Omit<CourseSummary, "_count"> {
  lessons: LessonSummary[];
  _count: { enrollments: number };
  enrolled: boolean;
  isOwner: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  order: number;
  course: { id: string; instructorId: string; published: boolean };
}

export interface EnrollmentRow {
  id: string;
  enrolledAt: string;
  course: {
    id: string;
    title: string;
    description: string;
    instructor: { name: string };
    _count: { lessons: number };
  };
  totalLessons: number;
  completedLessons: number;
  progress: number;
}

export interface CourseProgress {
  enrolled: boolean;
  completedLessonIds: string[];
}

export interface AdminUser extends User {
  createdAt: string;
  _count: { enrollments: number; courses: number };
}
