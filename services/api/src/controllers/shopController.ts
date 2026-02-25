import { Response } from 'express';
import { Product } from '../models/Product';
import { Order } from '../models/Order';
import { Shop } from '../models/Shop';
import { AuthRequest } from '../types/common';
import { apiResponse } from '../utils/response';
import { emitOrderUpdate } from '../sockets/orderSocket';

export const addProduct = async (req: AuthRequest, res: Response) => {
  const product = await Product.create(req.body);
  res.status(201).json(apiResponse(true, 'Product added', product));
};
export const editProduct = async (req: AuthRequest, res: Response) => {
  const product = await Product.findByIdAndUpdate(req.params.productId, req.body, { new: true });
  res.json(apiResponse(true, 'Product updated', product));
};
export const deleteProduct = async (req: AuthRequest, res: Response) => {
  await Product.findByIdAndDelete(req.params.productId);
  res.json(apiResponse(true, 'Product deleted'));
};
export const updateOrderDecision = async (req: AuthRequest, res: Response) => {
  const orderStatus = req.body.accept ? 'ACCEPTED' : 'CANCELLED';
  const order = await Order.findByIdAndUpdate(req.params.orderId, { orderStatus }, { new: true });
  if (order) emitOrderUpdate(order.id, orderStatus, order.riderId?.toString());
  res.json(apiResponse(true, `Order ${orderStatus.toLowerCase()}`, order));
};
export const shopEarnings = async (req: AuthRequest, res: Response) => {
  const shops = await Shop.find({ ownerId: req.user?.userId });
  const shopIds = shops.map((s) => s.id);
  const orders = await Order.find({ shopId: { $in: shopIds }, orderStatus: 'DELIVERED' });
  const earnings = orders.reduce((sum, o) => sum + o.totalAmount - o.platformCommission, 0);
  res.json(apiResponse(true, 'Earnings fetched', { earnings }));
};
export const requestPayout = async (_req: AuthRequest, res: Response) => {
  res.json(apiResponse(true, 'Payout request submitted'));
};
