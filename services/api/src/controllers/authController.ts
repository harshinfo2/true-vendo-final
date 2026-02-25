import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { User } from '../models/User';
import { ApiError } from '../utils/ApiError';
import { apiResponse } from '../utils/response';
import { signToken } from '../utils/token';

export const register = async (req: Request, res: Response) => {
  const user = await User.create(req.body);
  const token = signToken({ userId: user.id, role: user.role });
  res.status(StatusCodes.CREATED).json(apiResponse(true, 'Registered successfully', { token, user }));
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid credentials');
  }
  const token = signToken({ userId: user.id, role: user.role });
  res.json(apiResponse(true, 'Login successful', { token, user }));
};

export const logout = async (_req: Request, res: Response) => {
  res.json(apiResponse(true, 'Logout successful'));
};
