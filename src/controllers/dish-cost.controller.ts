import { AuthRequest } from "../middleware/auth.middleware";
import {
  createDishCostSchema,
  updateDishCostSchema,
} from "../validators/dish-cost.validator";
import {
  createDishCost,
  getDishCosts,
  updateDishCost,
} from "../services/dish-cost.service";
import { asyncHandler } from "../utils/async-handler";
import { ParamsDictionary } from "express-serve-static-core";
import { sendSuccess } from "../utils/sendResponse";
import { buildPagination } from "../utils/pagination";
import { PaginationQuery } from "../types/pagination";

interface DishCostParams extends ParamsDictionary {
  id: string;
}

export const createDishCostController = asyncHandler<AuthRequest>(
  async (req, res) => {
    const restaurantId = req.user.restaurantId;
    const validatedData = createDishCostSchema.parse(req.body);
    const result = await createDishCost({
      restaurantId,
      ...validatedData,
    });

    return sendSuccess(res, {
      statusCode: 201,
      message: "Dish cost created successfully",
      data: result,
    });
  },
);

export const getDishCostsController = asyncHandler<
  AuthRequest<ParamsDictionary, unknown, unknown, PaginationQuery>
>(async (req, res) => {
  const restaurantId = req.user.restaurantId;
  const pagination = buildPagination(req.query);
  const result = await getDishCosts({ restaurantId, pagination });
  return sendSuccess(res, {
    data: result.dishCosts,
    meta: result.meta,
  });
});

export const updateDishCostController = asyncHandler<
  AuthRequest<DishCostParams>
>(async (req, res) => {
  const restaurantId = req.user.restaurantId;
  const validatedData = updateDishCostSchema.parse(req.body);
  const result = await updateDishCost({
    id: req.params.id,
    restaurantId,
    ...validatedData,
  });

  return sendSuccess(res, {
    message: "Dish cost updated successfully",
    data: result,
  });
});
