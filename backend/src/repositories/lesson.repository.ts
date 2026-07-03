import { prisma } from "../config/prisma";

export const lessonRepository = {
  findById: (id: string) =>
    prisma.lesson.findUnique({ where: { id }, include: { course: { select: { id: true, instructorId: true, published: true } } } }),
  create: (data: { title: string; content: string; order: number; courseId: string }) =>
    prisma.lesson.create({ data }),
  update: (id: string, data: { title?: string; content?: string; order?: number }) =>
    prisma.lesson.update({ where: { id }, data }),
  delete: (id: string) => prisma.lesson.delete({ where: { id } }),
};
