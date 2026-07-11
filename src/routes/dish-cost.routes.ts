import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import {
  createDishCostController,
  getDishCostsController,
  updateDishCostController,
} from "../controllers/dish-cost.controller";

const router = Router();

router.post("/", authMiddleware, createDishCostController);

router.get("/", authMiddleware, getDishCostsController);

router.put("/:id", authMiddleware, updateDishCostController);

export default router;
