import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { getDashboardMetrics } from "../services/dashboard.service";
import { getDashboardOverview } from "../services/dashboard-overview.service";

export const dashboardSummary = async (req: AuthRequest, res: Response) => {
  try {
    const metrics = await getDashboardMetrics(req.user.restaurantId);
    res.status(200).json(metrics);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to fetch dashboard",
    });
  }
};

export const dashboardOverviewController = async (
  req: AuthRequest,
  res: Response,
) => {
  const result = await getDashboardOverview(req.user.restaurantId);
  res.status(200).json(result);
};
