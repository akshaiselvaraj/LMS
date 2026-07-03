import { Router } from "express";
import { enrollmentController } from "../controllers/enrollment.controller";
import { requireAuth, requireRole } from "../middleware/auth";

const router = Router();
router.get("/enrollments", requireAuth, requireRole("STUDENT"), enrollmentController.mine);
export default router;
