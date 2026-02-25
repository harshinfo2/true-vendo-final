import { Response } from 'express';
import { AuthRequest } from '../types/common';
import { Rider } from '../models/Rider';
import { Order } from '../models/Order';
import { apiResponse } from '../utils/response';
import { emitOrderUpdate } from '../sockets/orderSocket';

export const toggleOnline = async (req: AuthRequest, res: Response) => {
  const rider = await Rider.findOneAndUpdate(
    { userId: req.user?.userId },
    { isOnline: req.body.isOnline, currentLocation: req.body.currentLocation },
    { upsert: true, new: true }
  );
  res.json(apiResponse(true, 'Rider status updated', rider));
};

export const acceptOrder = async (req: AuthRequest, res: Response) => {
  const order = await Order.findByIdAndUpdate(
    req.params.orderId,
    { riderId: req.user?.userId, orderStatus: 'ACCEPTED' },
    { new: true }
  );
  if (order) emitOrderUpdate(order.id, order.orderStatus, req.user?.userId);
  res.json(apiResponse(true, 'Order accepted', order));
};

export const updateDeliveryStatus = async (req: AuthRequest, res: Response) => {
  const order = await Order.findByIdAndUpdate(req.params.orderId, { orderStatus: req.body.orderStatus }, { new: true });
  if (order) emitOrderUpdate(order.id, order.orderStatus, order.riderId?.toString());
  res.json(apiResponse(true, 'Order status updated', order));
};

export const riderEarnings = async (req: AuthRequest, res: Response) => {
  const delivered = await Order.countDocuments({ riderId: req.user?.userId, orderStatus: 'DELIVERED' });
  res.json(apiResponse(true, 'Rider earnings', { deliveredOrders: delivered, estimatedEarnings: delivered * 40 }));
};
