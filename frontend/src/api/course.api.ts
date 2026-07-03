import { api } from "./client";
import type { CourseSummary, CourseDetail, Lesson } from "../utils/types";

export const courseApi = {
  list: () => api.get<CourseSummary[]>("/courses").then(r => r.data),
  listMine: () => api.get<CourseSummary[]>("/courses/mine").then(r => r.data),
  get: (id: string) => api.get<CourseDetail>(`/courses/${id}`).then(r => r.data),
  create: (data: { title: string; description: string }) =>
    api.post<CourseSummary>("/courses", data).then(r => r.data),
  update: (id: string, data: { title?: string; description?: string; published?: boolean }) =>
    api.patch(`/courses/${id}`, data).then(r => r.data),
  remove: (id: string) => api.delete(`/courses/${id}`),
  addLesson: (courseId: string, data: { title: string; content: string; order: number }) =>
    api.post(`/courses/${courseId}/lessons`, data).then(r => r.data),
  getLesson: (lessonId: string) => api.get<Lesson>(`/lessons/${lessonId}`).then(r => r.data),
  updateLesson: (lessonId: string, data: { title?: string; content?: string; order?: number }) =>
    api.patch(`/lessons/${lessonId}`, data).then(r => r.data),
  removeLesson: (lessonId: string) => api.delete(`/lessons/${lessonId}`),
};
