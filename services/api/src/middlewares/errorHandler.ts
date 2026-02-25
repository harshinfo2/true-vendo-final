import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/ApiError';
import { apiResponse } from '../utils/response';

export const notFound = (_req: Request, res: Response) => {
  res.status(404).json(apiResponse(false, 'Route not found'));
};

export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json(apiResponse(false, err.message, err.details));
  }

  return res.status(500).json(apiResponse(false, 'Internal server error'));
};
