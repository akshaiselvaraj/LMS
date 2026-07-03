import type { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service";

export const authController = {
  async register(req: Request, res: Response, next: NextFunction) {
    try { res.status(201).json(await authService.register(req.body)); } catch (e) { next(e); }
  },
  async login(req: Request, res: Response, next: NextFunction) {
    try { res.json(await authService.login(req.body)); } catch (e) { next(e); }
  },
  async me(req: Request, res: Response, next: NextFunction) {
    try { res.json(await authService.me(req.user!.id)); } catch (e) { next(e); }
  },
};
