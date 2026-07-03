import { lessonRepository } from "../repositories/lesson.repository";
import { courseService } from "./course.service";
import { ApiError } from "../utils/ApiError";
import type { Role } from "../types";

type Actor = { id: string; role: Role };

export const lessonService = {
  async create(courseId: string, actor: Actor, data: { title: string; content: string; order: number }) {
    await courseService.assertOwnership(courseId, actor);
    return lessonRepository.create({ ...data, courseId });
  },

  async update(lessonId: string, actor: Actor, data: { title?: string; content?: string; order?: number }) {
    const lesson = await lessonRepository.findById(lessonId);
    if (!lesson) throw ApiError.notFound("Lesson not found");
    if (lesson.course.instructorId !== actor.id && actor.role !== "ADMIN") {
      throw ApiError.forbidden("Only the course instructor can do that");
    }
    return lessonRepository.update(lessonId, data);
  },

  async remove(lessonId: string, actor: Actor) {
    const lesson = await lessonRepository.findById(lessonId);
    if (!lesson) throw ApiError.notFound("Lesson not found");
    if (lesson.course.instructorId !== actor.id && actor.role !== "ADMIN") {
      throw ApiError.forbidden("Only the course instructor can do that");
    }
    return lessonRepository.delete(lessonId);
  },

  async getForStudent(lessonId: string, actor: Actor) {
    const lesson = await lessonRepository.findById(lessonId);
    if (!lesson || !lesson.course.published) throw ApiError.notFound("Lesson not found");
    return lesson;
  },
};
