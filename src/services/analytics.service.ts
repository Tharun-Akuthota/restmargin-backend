import prisma from "../config/prisma";
import { AnalyticsFilter } from "../types/analytics";
import { buildAnalyticsWhereClause } from "../utils/analytics-query";
import { normalizeDishName } from "../utils/normalize";

export const getProfitSummary = async (filter: AnalyticsFilter) => {
  const where = buildAnalyticsWhereClause(filter);

  const [orders, dishCosts] = await Promise.all([
    prisma.order.findMany({ where }),
    prisma.dishCost.findMany({
      where: {
        restaurantId: filter.restaurantId,
      },
    }),
  ]);

  const dishCostMap = new Map<
    string,
    { ingredientCost: number; packagingCost: number }
  >();

  dishCosts.forEach((dish) => {
    dishCostMap.set(normalizeDishName(dish.dishName), {
      ingredientCost: dish.ingredientCost,
      packagingCost: dish.packagingCost,
    });
  });

  let totalRevenue = 0;
  let totalCommission = 0;
  let totalDiscount = 0;
  let totalGST = 0;

  let totalIngredientCost = 0;
  let totalPackagingCost = 0;

  // TODO: For very large datasets, Prisma's aggregate() can calculate totals in the database:

  for (const order of orders) {
    totalRevenue += order.grossAmount;
    totalCommission += order.commission;
    totalGST += order.gst;
    totalDiscount += order.restaurantDiscount;

    const dishCost = dishCostMap.get(normalizeDishName(order.dishName));

    if (dishCost) {
      totalIngredientCost += dishCost.ingredientCost;
      totalPackagingCost += dishCost.packagingCost;
    }
  }

  const estimatedProfit =
    totalRevenue - totalCommission - totalDiscount - totalGST;
  const realProfit = estimatedProfit - totalIngredientCost - totalPackagingCost;

  return {
    estimatedProfit,
    totalRevenue,
    totalCommission,
    totalDiscount,
    totalGST,
    totalIngredientCost,
    totalPackagingCost,
    realProfit,
  };
};

export const getDishProfitability = async (filter: AnalyticsFilter) => {
  const where = buildAnalyticsWhereClause(filter);
  const [orders, dishCosts] = await Promise.all([
    prisma.order.findMany({ where }),
    prisma.dishCost.findMany({
      where: {
        restaurantId: filter.restaurantId,
      },
    }),
  ]);

  const dishCostsMap = new Map<
    string,
    {
      ingredientCost: number;
      packagingCost: number;
    }
  >();

  dishCosts.forEach((dish) => {
    dishCostsMap.set(normalizeDishName(dish.dishName), dish);
  });

  const dishStats = new Map<
    string,
    {
      dishName: string;
      orders: number;
      revenue: number;
      profit: number;
      profitMargin: number;
    }
  >();

  for (const order of orders) {
    const normalizedDish = normalizeDishName(order.dishName);
    const cost = dishCostsMap.get(normalizedDish);

    if (!cost) continue;

    const orderProfit =
      order.grossAmount -
      order.commission -
      order.gst -
      order.restaurantDiscount -
      cost.ingredientCost -
      cost.packagingCost;

    if (!dishStats.has(normalizedDish)) {
      dishStats.set(normalizedDish, {
        dishName: order.dishName,
        orders: 0,
        revenue: 0,
        profit: 0,
      });
    }

    const current = dishStats.get(normalizedDish);

    current.orders += 1;
    current.revenue += order.grossAmount;
    current.profit += orderProfit;
    current.profitMargin =
      current.revenue > 0
        ? Number(((current.profit / current.revenue) * 100).toFixed(2))
        : 0;
  }

  return Array.from(dishStats.values()).sort((a, b) => b.profit - a.profit);
};

export const getLossMakingDishes = async (filter: AnalyticsFilter) => {
  const dishes = await getDishProfitability(filter);
  return dishes.filter((dish) => dish.profit < 0);
};

export const getMissingCostConfigurations = async (filter: AnalyticsFilter) => {
  const where = buildAnalyticsWhereClause(filter);
  const [orders, dishCosts] = await Promise.all([
    prisma.order.findMany({
      where,
      select: {
        dishName: true,
      },
    }),
    prisma.dishCost.findMany({
      where: {
        restaurantId: filter.restaurantId,
      },
      select: {
        dishName: true,
      },
    }),
  ]);

  const configurationDishes = new Set(
    dishCosts.map((dish) => normalizeDishName(dish.dishName)),
  );

  const missingDishMap = new Map<
    string,
    { dishName: string; orderCount: number }
  >();

  for (const order of orders) {
    const normalizedDish = normalizeDishName(order.dishName);

    if (!configurationDishes.has(normalizedDish)) {
      if (!missingDishMap.has(normalizedDish)) {
        missingDishMap.set(normalizedDish, {
          dishName: order.dishName,
          orderCount: 0,
        });
      }

      const entry = missingDishMap.get(normalizedDish)!;
      entry.orderCount++;
    }
  }

  return Array.from(missingDishMap.values()).sort(
    (a, b) => b.orderCount - a.orderCount,
  );
};
