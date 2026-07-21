import { Response } from "express";
import { ZodError } from "zod";
import { AuthRequest } from "../middleware/auth.middleware";
import { getDashboardMetrics } from "../services/dashboard.service";
import { getDashboardOverview } from "../services/dashboard-overview.service";

import { analyticsFilterSchema } from "../validators/analytics.validator";
import { AnalyticsFilter } from "../types/analytics";
import { buildAnalyticsFilter } from "../utils/build-analytics-filter";
import { asyncHandler } from "../utils/async-handler";

export const dashboardSummary = async (req: AuthRequest, res: Response) => {
  try {
    const filter = buildAnalyticsFilter(req);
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

export const dashboardOverviewController = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const filter = buildAnalyticsFilter(req);
    const result = await getDashboardOverview(filter);
    return res.status(200).json(result);
  },
);
