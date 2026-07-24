import { Prisma } from "@prisma/client";
import { BuildDishCostFiltersInput } from "../../types/dish-cost";

export const buildDishCostFilters = ({
  restaurantId,
  filters,
}: BuildDishCostFiltersInput): Prisma.DishCostWhereInput => {
  const where: Prisma.DishCostWhereInput = { restaurantId };

  if (filters.dishName?.trim()) {
    where.dishName = {
      contains: filters.dishName.trim(),
      mode: "insensitive",
    };
  }
  return where;
};
