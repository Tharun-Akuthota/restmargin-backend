import prisma from "../config/prisma";
import { AnalyticsFilter } from "../types/analytics";
import { buildAnalyticsWhereClause } from "../utils/analytics-query";

export const getDashboardMetrics = async (filter: AnalyticsFilter) => {
  const where = buildAnalyticsWhereClause(filter);
  const summary = await prisma.order.aggregate({
    where,
    _count: {
      id: true,
    },
    _sum: {
      grossAmount: true,
      commission: true,
      restaurantDiscount: true,
      gst: true,
    },
  });

  const totalOrders = summary._count.id;

  const totalRevenue = summary._sum.grossAmount ?? 0;
  const totalCommission = summary._sum.commission ?? 0;
  const totalDiscount = summary._sum.restaurantDiscount ?? 0;
  const totalGST = summary._sum.gst ?? 0;

  const estimatedProfit =
    totalRevenue - totalCommission - totalDiscount - totalGST;

  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return {
    totalOrders,
    totalRevenue,
    totalCommission,
    totalDiscount,
    totalGST,
    estimatedProfit,
    averageOrderValue,
    profitPerOrder: totalOrders > 0 ? estimatedProfit / totalOrders : 0,
  };
};
