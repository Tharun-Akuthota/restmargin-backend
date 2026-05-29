import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { dashboardSummary } from "../controllers/dashboard.controller";

const router = Router();

router.get("/summary", authMiddleware, dashboardSummary);

export default router;
