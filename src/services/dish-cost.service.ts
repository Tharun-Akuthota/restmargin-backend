import prisma from "../config/prisma";
import { AppError } from "../errors/AppError";
import {
  CreateDishCostInput,
  GetDishCostsInput,
  UpdateDishCostInput,
} from "../types/dish-cost";
import { buildPaginationMeta } from "../utils/paginationMeta";

export const createDishCost = async (data: CreateDishCostInput) => {
  const { restaurantId, dishName, ingredientCost, packagingCost } = data;

  const existingDish = await prisma.dishCost.findFirst({
    where: {
      restaurantId,
      dishName,
    },
  });

  if (existingDish) {
    throw new AppError("Dish cost already exists. Use update instead.", 409);
  }

  return prisma.dishCost.create({
    data: {
      restaurantId,
      dishName,
      ingredientCost,
      packagingCost,
    },
  });
};

export const getDishCosts = async ({
  restaurantId,
  pagination,
}: GetDishCostsInput) => {
  const [dishCosts, total] = await Promise.all([
    prisma.dishCost.findMany({
      where: {
        restaurantId,
      },
      orderBy: {
        dishName: "asc",
      },
      skip: pagination.skip,
      take: pagination.take,
    }),

    prisma.dishCost.count({
      where: {
        restaurantId,
      },
    }),
  ]);

  const { page, limit } = pagination;

  const meta = buildPaginationMeta({
    page,
    limit,
    total,
  });

  return {
    dishCosts,
    meta,
  };
};

export const updateDishCost = async (data: UpdateDishCostInput) => {
  const { id, restaurantId, ingredientCost, packagingCost } = data;

  const dish = await prisma.dishCost.findFirst({
    where: {
      id,
      restaurantId,
    },
  });

  if (!dish) {
    throw new AppError("Dish cost not found", 404);
  }

  return prisma.dishCost.update({
    where: {
      id,
    },
    data: {
      ingredientCost,
      packagingCost,
    },
  });
};
