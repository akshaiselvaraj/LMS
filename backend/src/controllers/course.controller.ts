import type { Request, Response, NextFunction } from "express";
import { courseService } from "../services/course.service";

export const courseController = {
  async list(_req: Request, res: Response, next: NextFunction) {
    try { res.json(await courseService.listPublished()); } catch (e) { next(e); }
  },
  async listMine(req: Request, res: Response, next: NextFunction) {
    try { res.json(await courseService.listMine(req.user!.id)); } catch (e) { next(e); }
  },
  async get(req: Request, res: Response, next: NextFunction) {
    try { res.json(await courseService.getById(req.params.id, req.user)); } catch (e) { next(e); }
  },
  async create(req: Request, res: Response, next: NextFunction) {
    try { res.status(201).json(await courseService.create(req.user!.id, req.body)); } catch (e) { next(e); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try { res.json(await courseService.update(req.params.id, req.user!, req.body)); } catch (e) { next(e); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try { await courseService.remove(req.params.id, req.user!); res.status(204).end(); } catch (e) { next(e); }
  },
};
