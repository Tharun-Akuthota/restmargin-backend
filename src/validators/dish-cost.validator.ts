import { z } from "zod";

export const createDishCostSchema = z.object({
  dishName: z
    .string()
    .trim()
    .min(2, "Dish name must be atleast 2 characters")
    .max(100, "Dish name too long"),

  ingredientCost: z.number().min(0, "Ingredient Cost cannot be negative"),

  packagingCost: z.number().min(0, "Packaging cost cannot be negative"),
});

export const updateDishCostSchema = z.object({
  ingredientCost: z.number().min(0, "Ingredient Cost cannot be negative"),
  packagingCost: z.number().min(0, "Packaging Cost cannot be negative"),
});
