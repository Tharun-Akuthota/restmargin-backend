import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import {
  dashboardOverviewController,
  dashboardSummary,
} from "../controllers/dashboard.controller";

const router = Router();

router.get("/", authMiddleware, dashboardOverviewController);
router.get("/summary", authMiddleware, dashboardSummary);

export default router;
