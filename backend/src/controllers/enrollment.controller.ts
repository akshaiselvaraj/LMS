import type { Request, Response, NextFunction } from "express";
import { enrollmentService } from "../services/enrollment.service";

export const enrollmentController = {
  async enroll(req: Request, res: Response, next: NextFunction) {
    try { res.status(201).json(await enrollmentService.enroll(req.user!.id, req.params.id)); } catch (e) { next(e); }
  },
  async mine(req: Request, res: Response, next: NextFunction) {
    try { res.json(await enrollmentService.myEnrollments(req.user!.id)); } catch (e) { next(e); }
  },
  async progress(req: Request, res: Response, next: NextFunction) {
    try { res.json(await enrollmentService.courseProgress(req.user!.id, req.params.id)); } catch (e) { next(e); }
  },
};
