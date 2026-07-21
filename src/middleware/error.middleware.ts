import { Response, Request, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/AppError";
import { logger } from "../utils/logger";

export const errorMiddleware = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof ZodError) {
    logger.warn(
      {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode: 400,
        issues: err.issues,
      },
      "Validation Failed",
    );

    return res.status(400).json({
      message: "Validation Failed",
      errors: err.issues,
    });
  }

  if (err instanceof AppError) {
    logger.warn(
      {
        requestId: req.requestId,
        method: req.method,
        path: req.originalUrl,
        statusCode: err.statusCode,
      },
      err.message,
    );
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  logger.error(
    {
      err,
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: 500,
    },
    "Unhandled exception",
  );

  return res.status(500).json({
    message: "Internal Server Error",
  });
};
