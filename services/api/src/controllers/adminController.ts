import { Request, Response } from 'express';
import { User } from '../models/User';
import { Shop } from '../models/Shop';
import { Order } from '../models/Order';
import { apiResponse } from '../utils/response';

export const approveShop = async (req: Request, res: Response) => {
  const shop = await Shop.findByIdAndUpdate(req.params.shopId, { isApproved: true }, { new: true });
  res.json(apiResponse(true, 'Shop approved', shop));
};

export const blockUser = async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate(req.params.userId, { isActive: false }, { new: true });
  res.json(apiResponse(true, 'User blocked', user));
};

export const setCommission = async (req: Request, res: Response) => {
  const shop = await Shop.findByIdAndUpdate(req.params.shopId, { commissionRate: req.body.commissionRate }, { new: true });
  res.json(apiResponse(true, 'Commission updated', shop));
};

export const analytics = async (_req: Request, res: Response) => {
  const [users, shops, orders] = await Promise.all([
    User.countDocuments(),
    Shop.countDocuments({ isApproved: true }),
    Order.countDocuments()
  ]);
  res.json(apiResponse(true, 'Analytics overview', { users, shops, orders }));
};
