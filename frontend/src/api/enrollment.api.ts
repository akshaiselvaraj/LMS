import { api } from "./client";
import type { EnrollmentRow, CourseProgress } from "../utils/types";

export const enrollmentApi = {
  enroll: (courseId: string) => api.post(`/courses/${courseId}/enroll`).then(r => r.data),
  mine: () => api.get<EnrollmentRow[]>("/me/enrollments").then(r => r.data),
  progress: (courseId: string) => api.get<CourseProgress>(`/courses/${courseId}/progress`).then(r => r.data),
  completeLesson: (lessonId: string) => api.post(`/lessons/${lessonId}/complete`).then(r => r.data),
};
