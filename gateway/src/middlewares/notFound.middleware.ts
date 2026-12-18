import type {
  Request,
  Response,
  NextFunction,
} from "express";

import AppError from "../utils/AppError.ts";

const notFoundMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  next(
    new AppError(
      `Route ${req.method} ${req.path} not found`,
      404
    )
  );
};

export default notFoundMiddleware;