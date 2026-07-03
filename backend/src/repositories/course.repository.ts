import { prisma } from "../config/prisma";

const courseListSelect = {
  id: true, title: true, description: true, published: true, createdAt: true,
  instructor: { select: { id: true, name: true } },
  _count: { select: { lessons: true, enrollments: true } },
};

export const courseRepository = {
  listPublished: () =>
    prisma.course.findMany({ where: { published: true }, select: courseListSelect, orderBy: { createdAt: "desc" } }),
  listByInstructor: (instructorId: string) =>
    prisma.course.findMany({ where: { instructorId }, select: courseListSelect, orderBy: { createdAt: "desc" } }),
  findById: (id: string) =>
    prisma.course.findUnique({
      where: { id },
      include: {
        instructor: { select: { id: true, name: true } },
        lessons: { orderBy: { order: "asc" }, select: { id: true, title: true, order: true } },
        _count: { select: { enrollments: true } },
      },
    }),
  create: (data: { title: string; description: string; instructorId: string }) =>
    prisma.course.create({ data }),
  update: (id: string, data: { title?: string; description?: string; published?: boolean }) =>
    prisma.course.update({ where: { id }, data }),
  delete: (id: string) => prisma.course.delete({ where: { id } }),
};
