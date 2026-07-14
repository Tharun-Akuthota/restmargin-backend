import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import {
  getProfitSummary,
  getDishProfitability,
  getMissingCostConfigurations,
  getLossMakingDishes,
} from "../services/analytics.service";
import { analyticsFilterSchema } from "../validators/analytics.validator";
import { ZodError } from "zod";
import { AnalyticsFilter } from "../types/analytics";

export const profitSummaryController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const validatedQuery = analyticsFilterSchema.parse(req.query);
    const filter: AnalyticsFilter = {
      restaurantId: req.user.restaurantId,
      startDate: validatedQuery.startDate
        ? new Date(validatedQuery.startDate)
        : undefined,
      endDate: validatedQuery.endDate
        ? new Date(validatedQuery.endDate)
        : undefined,
    };

    const result = await getProfitSummary(filter);
    return res.status(200).json(result);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        message: "Validation Failed",
        errors: err.issues,
      });
    }

    console.error(err);

    return res.status(500).json({
      message: err.message,
    });
  }
};

export const dishProfitabilityController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const validatedQuery = analyticsFilterSchema.parse(req.query);
    const filter: AnalyticsFilter = {
      restaurantId: req.user.restaurantId,
      startDate: validatedQuery.startDate
        ? new Date(validatedQuery.startDate)
        : undefined,
      endDate: validatedQuery.endDate
        ? new Date(validatedQuery.endDate)
        : undefined,
    };

    const result = await getDishProfitability(filter);
    return res.status(200).json(result);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        message: "Validation Failed",
        errors: err.issues,
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

export const lossMakingDishesController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const validatedQuery = analyticsFilterSchema.parse(req.query);
    const filter: AnalyticsFilter = {
      restaurantId: req.user.restaurantId,
      startDate: validatedQuery.startDate
        ? new Date(validatedQuery.startDate)
        : undefined,
      endDate: validatedQuery.endDate
        ? new Date(validatedQuery.endDate)
        : undefined,
    };

    const result = await getLossMakingDishes(filter);
    return res.status(200).json(result);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        message: "Validation Failed",
        errors: err.issues,
      });
    }

    return res.status(500).json({
      message: err.message,
    });
  }
};

export const missingCostController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const validatedQuery = analyticsFilterSchema.parse(req.query);
    const filter: AnalyticsFilter = {
      restaurantId: req.user.restaurantId,
      startDate: validatedQuery.startDate
        ? new Date(validatedQuery.startDate)
        : undefined,
      endDate: validatedQuery.endDate
        ? new Date(validatedQuery.endDate)
        : undefined,
    };

    const result = await getMissingCostConfigurations(filter);
    return res.status(200).json(result);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        message: "Validation Failed",
        errors: err.issues,
      });
    }

    return res.status(500).json({ message: err.message });
  }
};
