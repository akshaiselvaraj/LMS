import { Router } from "express";
import { lessonController } from "../controllers/lesson.controller";
import { requireAuth, requireRole } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { updateLessonSchema } from "../validators/lesson.validator";

const router = Router();
router.get("/:id", requireAuth, lessonController.get);
router.patch("/:id", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), validate(updateLessonSchema), lessonController.update);
router.delete("/:id", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), lessonController.remove);
router.post("/:id/complete", requireAuth, requireRole("STUDENT"), lessonController.complete);
export default router;
