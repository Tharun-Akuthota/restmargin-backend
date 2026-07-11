import {
  getLossMakingDishes,
  getProfitSummary,
  getDishProfitability,
  getMissingCostConfigurations,
} from "./analytics.service";

import { AnalyticsFilter } from "../types/analytics";

export const getDashboardOverview = async (filter: AnalyticsFilter) => {
  const [summary, profitability, lossMaking, missing] = await Promise.all([
    getProfitSummary(filter),
    getDishProfitability(filter),
    getLossMakingDishes(filter),
    getMissingCostConfigurations(filter),
  ]);

  return {
    summary: summary,
    topProfitableDishes: profitability.slice(0, 5),
    lossMakingDishes: lossMaking,
    missingCosts: missing,
  };
};
