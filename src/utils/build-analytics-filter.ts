import { AuthRequest } from "../middleware/auth.middleware";
import { AnalyticsFilter } from "../types/analytics";
import { analyticsFilterSchema } from "../validators/analytics.validator";

export const buildAnalyticsFilter = (req: AuthRequest): AnalyticsFilter => {
  const validateQuery = analyticsFilterSchema.parse(req.query);

  return {
    restaurantId: req.user.restaurantId,
    startDate: validateQuery.startDate
      ? new Date(validateQuery.startDate)
      : undefined,
    endDate: validateQuery.endDate
      ? new Date(validateQuery.endDate)
      : undefined,
  };
};
