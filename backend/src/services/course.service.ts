import { courseRepository } from "../repositories/course.repository";
import { enrollmentRepository } from "../repositories/enrollment.repository";
import { ApiError } from "../utils/ApiError";
import type { Role } from "../types";

type Actor = { id: string; role: Role } | undefined;

export const courseService = {
  listPublished: () => courseRepository.listPublished(),
  listMine: (instructorId: string) => courseRepository.listByInstructor(instructorId),

  async getById(id: string, actor: Actor) {
    const course = await courseRepository.findById(id);
    if (!course) throw ApiError.notFound("Course not found");

    const isOwner = actor?.id === course.instructorId;
    const isAdmin = actor?.role === "ADMIN";
    if (!course.published && !isOwner && !isAdmin) throw ApiError.notFound("Course not found");

    let enrolled = false;
    if (actor && actor.role === "STUDENT") {
      enrolled = !!(await enrollmentRepository.findByStudentAndCourse(actor.id, id));
    }
    return { ...course, enrolled, isOwner };
  },

  create: (instructorId: string, data: { title: string; description: string }) =>
    courseRepository.create({ ...data, instructorId }),

  async update(id: string, actor: { id: string; role: Role }, data: { title?: string; description?: string; published?: boolean }) {
    await this.assertOwnership(id, actor);
    return courseRepository.update(id, data);
  },

  async remove(id: string, actor: { id: string; role: Role }) {
    await this.assertOwnership(id, actor);
    return courseRepository.delete(id);
  },

  async assertOwnership(courseId: string, actor: { id: string; role: Role }) {
    const course = await courseRepository.findById(courseId);
    if (!course) throw ApiError.notFound("Course not found");
    if (course.instructorId !== actor.id && actor.role !== "ADMIN") {
      throw ApiError.forbidden("Only the course instructor can do that");
    }
    return course;
  },
};
