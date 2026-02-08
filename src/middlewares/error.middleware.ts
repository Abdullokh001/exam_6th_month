import { Request, Response, NextFunction } from "express";

export const error_handler_middleware = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Error:", err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).send({
    success: false,
    message,
  });
};

export const not_found_middleware = (req: Request, res: Response, next: NextFunction) => {
  res.status(404).send({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
};