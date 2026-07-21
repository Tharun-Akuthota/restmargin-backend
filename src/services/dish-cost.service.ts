import prisma from "../config/prisma";
import { AppError } from "../errors/AppError";
import { CreateDishCostInput, UpdateDishCostInput } from "../types/dish-cost";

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

export const getDishCosts = async (restaurantId: string) => {
  return prisma.dishCost.findMany({
    where: {
      restaurantId,
    },
    orderBy: {
      dishName: "asc",
    },
  });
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
