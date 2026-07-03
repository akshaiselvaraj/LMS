import type { Request, Response, NextFunction } from "express";
import { lessonService } from "../services/lesson.service";
import { enrollmentService } from "../services/enrollment.service";

export const lessonController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try { res.status(201).json(await lessonService.create(req.params.courseId, req.user!, req.body)); } catch (e) { next(e); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try { res.json(await lessonService.update(req.params.id, req.user!, req.body)); } catch (e) { next(e); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try { await lessonService.remove(req.params.id, req.user!); res.status(204).end(); } catch (e) { next(e); }
  },
  async get(req: Request, res: Response, next: NextFunction) {
    try { res.json(await lessonService.getForStudent(req.params.id, req.user!)); } catch (e) { next(e); }
  },
  async complete(req: Request, res: Response, next: NextFunction) {
    try { res.status(201).json(await enrollmentService.completeLesson(req.user!.id, req.params.id)); } catch (e) { next(e); }
  },
};
