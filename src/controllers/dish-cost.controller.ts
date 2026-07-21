import { Response } from "express";
import { ZodError } from "zod";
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

interface DishCostParams extends ParamsDictionary {
  id: string;
}

export const createDishCostController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const restaurantId = req.user.restaurantId;

    const validatedData = createDishCostSchema.parse(req.body);

    const result = await createDishCost({
      restaurantId,
      ...validatedData,
    });

    res.status(201).json(result);
  } catch (err: any) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        message: "Validation Failed",
        errors: err.issues,
      });
    }

    console.error(err);
    return res.status(400).json({
      message: err.message,
    });
  }
};

export const getDishCostsController = async (
  req: AuthRequest,
  res: Response,
) => {
  try {
    const restaurantId = req.user.restaurantId;
    const result = await getDishCosts(restaurantId);

    res.status(200).json(result);
  } catch (err: any) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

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

  res.status(200).json(result);
});
