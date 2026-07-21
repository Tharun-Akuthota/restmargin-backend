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
