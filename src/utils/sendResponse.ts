import { Response } from "express";

interface SendSuccessResponse<T, M extends object = Record<string, never>> {
  statusCode?: number;
  message?: string;
  data: T;
  meta?: M;
}

export const sendSuccess = <T, M extends object = Record<string, never>>(
  res: Response,
  { statusCode = 200, message, data, meta }: SendSuccessResponse<T, M>,
) => {
  return res.status(statusCode).json({
    success: true,
    ...(message !== undefined && { message }),
    data,
    ...(meta !== undefined && { meta }),
  });
};
