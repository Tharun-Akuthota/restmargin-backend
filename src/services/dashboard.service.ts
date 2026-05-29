import prisma from "../config/prisma";

export const getDashboardMetrics = async (restaurantId: string) => {
  const orders = await prisma.order.findMany({
    where: {
      restaurantId,
    },
  });

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.grossAmount,
    0,
  );

  const totalCommission = orders.reduce(
    (sum, order) => sum + order.commission,
    0,
  );

  const totalDiscount = orders.reduce(
    (sum, order) => sum + order.restaurantDiscount,
    0,
  );

  const totalGST = orders.reduce((sum, order) => sum + order.gst, 0);

  const estimatedProfit =
    totalRevenue - totalCommission - totalDiscount - totalGST;

  const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const profitPerOrder = totalOrders > 0 ? estimatedProfit / totalOrders : 0;

  return {
    totalOrders,
    totalRevenue,
    totalCommission,
    totalDiscount,
    totalGST,
    estimatedProfit,
    averageOrderValue,
    profitPerOrder,
  };
};
