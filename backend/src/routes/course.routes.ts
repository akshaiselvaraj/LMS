import { Router } from "express";
import { courseController } from "../controllers/course.controller";
import { lessonController } from "../controllers/lesson.controller";
import { enrollmentController } from "../controllers/enrollment.controller";
import { requireAuth, requireRole, optionalAuth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { createCourseSchema, updateCourseSchema } from "../validators/course.validator";
import { createLessonSchema } from "../validators/lesson.validator";

const router = Router();

router.get("/", courseController.list);
router.get("/mine", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), courseController.listMine);
router.post("/", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), validate(createCourseSchema), courseController.create);

router.get("/:id", optionalAuth, courseController.get);
router.patch("/:id", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), validate(updateCourseSchema), courseController.update);
router.delete("/:id", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), courseController.remove);

router.post("/:courseId/lessons", requireAuth, requireRole("INSTRUCTOR", "ADMIN"), validate(createLessonSchema), lessonController.create);

router.post("/:id/enroll", requireAuth, requireRole("STUDENT"), enrollmentController.enroll);
router.get("/:id/progress", requireAuth, requireRole("STUDENT"), enrollmentController.progress);

export default router;
