import { Router } from "express";
import { adminController } from "../controllers/admin.controller";
import { requireAuth, requireRole } from "../middleware/auth";

const router = Router();
router.get("/users", requireAuth, requireRole("ADMIN"), adminController.listUsers);
export default router;
