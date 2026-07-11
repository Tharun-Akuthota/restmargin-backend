import { Router } from "express";
import {
  profitSummaryController,
  dishProfitabilityController,
  missingCostController,
  lossMakingDishesController,
} from "../controllers/analytics.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/profit-summary", authMiddleware, profitSummaryController);
router.get("/dish-profitability", authMiddleware, dishProfitabilityController);
router.get("/missing-costs", authMiddleware, missingCostController);
router.get("/loss-making-dishes", authMiddleware, lossMakingDishesController);

export default router;
