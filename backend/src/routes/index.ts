import { Router } from "express";
import authRoutes from "./auth.routes";
import courseRoutes from "./course.routes";
import lessonRoutes from "./lesson.routes";
import enrollmentRoutes from "./enrollment.routes";
import adminRoutes from "./admin.routes";

const router = Router();
router.use("/auth", authRoutes);
router.use("/courses", courseRoutes);
router.use("/lessons", lessonRoutes);
router.use("/me", enrollmentRoutes);
router.use("/admin", adminRoutes);
export default router;
