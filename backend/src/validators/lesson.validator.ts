import { z } from "zod";

export const createLessonSchema = z.object({
  title: z.string().min(3),
  content: z.string().min(1),
  order: z.number().int().positive(),
});

export const updateLessonSchema = z.object({
  title: z.string().min(3).optional(),
  content: z.string().min(1).optional(),
  order: z.number().int().positive().optional(),
});
