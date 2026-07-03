import type { Request, Response, NextFunction } from "express";
import { adminService } from "../services/admin.service";

export const adminController = {
  async listUsers(_req: Request, res: Response, next: NextFunction) {
    try { res.json(await adminService.listUsers()); } catch (e) { next(e); }
  },
};
