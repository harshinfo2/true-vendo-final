import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AuthPayload } from '../types/common';

export const signToken = (payload: AuthPayload) =>
  jwt.sign(payload, env.jwtSecret, { expiresIn: env.jwtExpiresIn });

export const verifyToken = (token: string) => jwt.verify(token, env.jwtSecret) as AuthPayload;
