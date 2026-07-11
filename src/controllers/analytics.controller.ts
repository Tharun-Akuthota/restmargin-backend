import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import {
  getProfitSummary,
  getDishProfitability,
  getMissingCostConfigurations,
  getLossMakingDishes,
} from "../services/analytics.service";

export const profitSummaryController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const restaurantId = req.user.restaurantId;
    const result = await getProfitSummary(restaurantId);

    console.log(restaurantId);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const dishProfitabilityController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const restaurantId = req.user.restaurantId;
    const result = await getDishProfitability(restaurantId);

    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const lossMakingDishesController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const result = await getLossMakingDishes(req.user.restaurantId);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const missingCostController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const result = await getMissingCostConfigurations(req.user.restaurantId);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};
