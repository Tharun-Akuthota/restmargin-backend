import { PaginationParams } from "./pagination";
import { SortOrder } from "./sorting";

export interface CreateDishCostInput {
  restaurantId: string;
  dishName: string;
  ingredientCost: number;
  packagingCost: number;
}

export interface UpdateDishCostInput {
  restaurantId: string;
  id: string;
  ingredientCost: number;
  packagingCost: number;
}

export interface GetDishCostsInput {
  restaurantId: string;
  pagination: PaginationParams;
}

export interface DishCostFilters {
  dishName?: string;
}

export interface BuildDishCostFiltersInput {
  restaurantId: string;
  filters: DishCostFilters;
}

export interface DishCostFilters {
  dishName?: string;
  minIngredientCost?: number;
  maxIngredientCost?: number;
}

export const DISH_COST_SORTABLE_FIELDS = [
  "dishName",
  "ingredientCost",
] as const;

export type DishCostSortableField = (typeof DISH_COST_SORTABLE_FIELDS)[number];

export interface GetDishCostsRequest {
  restaurantId: string;
  pagination: PaginationParams;
  filters: DishCostFilters;
  sorting: {
    sortBy?: DishCostSortableField;
    sortOrder?: SortOrder;
  };
}
