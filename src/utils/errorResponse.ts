import type { Response } from "express";

export const errorResponse = (
  res: Response,
  statusCode: number,
  message: string,
  error: any = null,
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error,
  });
};
