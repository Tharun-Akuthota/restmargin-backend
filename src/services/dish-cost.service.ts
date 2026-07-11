import prisma from "../config/prisma";

interface CreateDishCostInput {
  restaurantId: string;
  dishName: string;
  ingredientCost: number;
  packagingCost: number;
}

export const createDishCost = async (data: CreateDishCostInput) => {
  const { restaurantId, dishName, ingredientCost, packagingCost } = data;

  const existingDish = await prisma.dishCost.findFirst({
    where: {
      restaurantId,
      dishName,
    },
  });

  if (existingDish) {
    throw new Error("Dish cost already exists. Use update instead.");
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

interface UpdateDishCostInput {
  restaurantId: string;
  id: string;
  ingredientCost: number;
  packagingCost: number;
}

export const updateDishCost = async (data: UpdateDishCostInput) => {
  const { id, restaurantId, ingredientCost, packagingCost } = data;

  const dish = await prisma.dishCost.findFirst({
    where: {
      id,
      restaurantId,
    },
  });

  if (!dish) {
    throw new Error("Dish cost not found");
  }

  return prisma.dishCost.update({
    where: {
      id,
    },
    data:{
      ingredientCost,
      packagingCost,
    }
  });
};
