import { NextFunction, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AuthRequest, Role } from '../types/common';
import { ApiError } from '../utils/ApiError';
import { verifyToken } from '../utils/token';

export const protect = (req: AuthRequest, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Unauthorized');
  }
  const token = header.split(' ')[1];
  req.user = verifyToken(token);
  next();
};

export const authorize = (...roles: Role[]) => (req: AuthRequest, _res: Response, next: NextFunction) => {
  if (!req.user || !roles.includes(req.user.role)) {
    throw new ApiError(StatusCodes.FORBIDDEN, 'Forbidden');
  }
  next();
};
