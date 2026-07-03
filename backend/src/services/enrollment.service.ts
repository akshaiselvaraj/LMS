import { enrollmentRepository } from "../repositories/enrollment.repository";
import { courseRepository } from "../repositories/course.repository";
import { lessonRepository } from "../repositories/lesson.repository";
import { ApiError } from "../utils/ApiError";

export const enrollmentService = {
  async enroll(studentId: string, courseId: string) {
    const course = await courseRepository.findById(courseId);
    if (!course || !course.published) throw ApiError.notFound("Course not found");
    const existing = await enrollmentRepository.findByStudentAndCourse(studentId, courseId);
    if (existing) throw ApiError.conflict("You are already enrolled in this course");
    return enrollmentRepository.create(studentId, courseId);
  },

  async myEnrollments(studentId: string) {
    const enrollments = await enrollmentRepository.listByStudent(studentId);
    return enrollments.map((e: any) => ({
      id: e.id,
      enrolledAt: e.enrolledAt,
      course: e.course,
      totalLessons: e.course._count.lessons,
      completedLessons: e._count.completions,
      progress: e.course._count.lessons === 0 ? 0 : Math.round((e._count.completions / e.course._count.lessons) * 100),
    }));
  },

  async courseProgress(studentId: string, courseId: string) {
    const enrollment = await enrollmentRepository.findByStudentAndCourse(studentId, courseId);
    if (!enrollment) return { enrolled: false, completedLessonIds: [] as string[] };
    const completedLessonIds = await enrollmentRepository.listCompletedLessonIds(enrollment.id);
    return { enrolled: true, completedLessonIds };
  },

  async completeLesson(studentId: string, lessonId: string) {
    const lesson = await lessonRepository.findById(lessonId);
    if (!lesson || !lesson.course.published) throw ApiError.notFound("Lesson not found");
    const enrollment = await enrollmentRepository.findByStudentAndCourse(studentId, lesson.course.id);
    if (!enrollment) throw ApiError.forbidden("Enroll in the course before completing lessons");
    try {
      return await enrollmentRepository.completeLesson(enrollment.id, lessonId);
    } catch {
      throw ApiError.conflict("Lesson already completed");
    }
  },
};
