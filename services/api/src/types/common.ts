import { Request } from 'express';

export type Role = 'customer' | 'shop' | 'rider' | 'admin';

export interface AuthPayload {
  userId: string;
  role: Role;
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
}
