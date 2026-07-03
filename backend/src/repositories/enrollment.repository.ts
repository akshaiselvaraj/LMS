import { prisma } from "../config/prisma";

export const enrollmentRepository = {
  create: (studentId: string, courseId: string) =>
    prisma.enrollment.create({ data: { studentId, courseId } }),
  findByStudentAndCourse: (studentId: string, courseId: string) =>
    prisma.enrollment.findUnique({ where: { studentId_courseId: { studentId, courseId } } }),
  listByStudent: (studentId: string) =>
    prisma.enrollment.findMany({
      where: { studentId },
      include: {
        course: {
          select: {
            id: true, title: true, description: true,
            instructor: { select: { name: true } },
            _count: { select: { lessons: true } },
          },
        },
        _count: { select: { completions: true } },
      },
      orderBy: { enrolledAt: "desc" },
    }),
  completeLesson: (enrollmentId: string, lessonId: string) =>
    prisma.lessonCompletion.create({ data: { enrollmentId, lessonId } }),
  listCompletedLessonIds: async (enrollmentId: string) => {
    const rows = await prisma.lessonCompletion.findMany({ where: { enrollmentId }, select: { lessonId: true } });
    return rows.map((r: { lessonId: string }) => r.lessonId);
  },
};
