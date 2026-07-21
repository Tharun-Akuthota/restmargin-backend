import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import {
  getProfitSummary,
  getDishProfitability,
  getMissingCostConfigurations,
  getLossMakingDishes,
} from "../services/analytics.service";
import { buildAnalyticsFilter } from "../utils/build-analytics-filter";
import { asyncHandler } from "../utils/async-handler";
import { ZodError } from "zod";

export const profitSummaryController = asyncHandler<AuthRequest>(
  async (req, res) => {
    const filter = buildAnalyticsFilter(req);
    const result = await getProfitSummary(filter);
    return res.status(200).json(result);
  },
);

export const dishProfitabilityController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const filter = buildAnalyticsFilter(req);
    const result = await getDishProfitability(filter);
    return res.status(200).json(result);
  },
);

export const lossMakingDishesController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const filter = buildAnalyticsFilter(req);
    const result = await getLossMakingDishes(filter);
    return res.status(200).json(result);
  },
);

export const missingCostController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const filter = buildAnalyticsFilter(req);
    const result = await getMissingCostConfigurations(filter);
    return res.status(200).json(result);
  },
);
