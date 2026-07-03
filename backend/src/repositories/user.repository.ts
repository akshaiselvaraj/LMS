import { prisma } from "../config/prisma";
import type { Role } from "../types";

export const userRepository = {
  findByEmail: (email: string) => prisma.user.findUnique({ where: { email } }),
  findById: (id: string) =>
    prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, role: true, createdAt: true } }),
  create: (data: { name: string; email: string; password: string; role: Role }) =>
    prisma.user.create({ data }),
  listAll: () =>
    prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true, _count: { select: { enrollments: true, courses: true } } },
      orderBy: { createdAt: "desc" },
    }),
};
