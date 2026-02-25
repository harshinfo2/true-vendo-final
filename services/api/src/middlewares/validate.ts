import { NextFunction, Request, Response } from 'express';
import { ObjectSchema } from 'joi';
import { ApiError } from '../utils/ApiError';

export const validate = (schema: ObjectSchema) => (req: Request, _res: Response, next: NextFunction) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    throw new ApiError(422, 'Validation error', error.details.map((d) => d.message));
  }
  next();
};
