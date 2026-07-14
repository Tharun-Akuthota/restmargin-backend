import { Response } from "express";
import { ZodError } from "zod";
import { AuthRequest } from "../middleware/auth.middleware";
import { getDashboardMetrics } from "../services/dashboard.service";
import { getDashboardOverview } from "../services/dashboard-overview.service";

import { analyticsFilterSchema } from "../validators/analytics.validator";
import { AnalyticsFilter } from "../types/analytics";

export const dashboardSummary = async (req: AuthRequest, res: Response) => {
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

    const metrics = await getDashboardMetrics(filter);
    return res.status(200).json(metrics);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(500).json({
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

export const dashboardOverviewController = async (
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

    const result = await getDashboardOverview(filter);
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
