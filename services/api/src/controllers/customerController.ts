import { Response } from 'express';
import { AuthRequest } from '../types/common';
import { Shop } from '../models/Shop';
import { Product } from '../models/Product';
import { Order } from '../models/Order';
import { apiResponse } from '../utils/response';
import { findNearestOnlineRider } from '../services/orderAssignment';
import { emitOrderUpdate } from '../sockets/orderSocket';

export const browseShops = async (req: AuthRequest, res: Response) => {
  const [lng, lat] = [Number(req.query.lng), Number(req.query.lat)];
  const shops = await Shop.find({
    isApproved: true,
    location: {
      $near: {
        $geometry: { type: 'Point', coordinates: [lng, lat] },
        $maxDistance: 5000
      }
    }
  });
  res.json(apiResponse(true, 'Nearby shops', shops));
};

export const browseProducts = async (req: AuthRequest, res: Response) => {
  const products = await Product.find({ shopId: req.params.shopId, isAvailable: true });
  res.json(apiResponse(true, 'Products fetched', products));
};

export const addToCart = async (_req: AuthRequest, res: Response) => {
  res.json(apiResponse(true, 'Cart stored client-side; move to Redis for scale'));
};

export const placeOrder = async (req: AuthRequest, res: Response) => {
  const order = await Order.create({ ...req.body, customerId: req.user?.userId });
  const rider = await findNearestOnlineRider(order.deliveryLocation.coordinates);
  if (rider) {
    order.riderId = rider.userId;
    await order.save();
  }
  emitOrderUpdate(order.id, order.orderStatus, order.riderId?.toString());
  res.status(201).json(apiResponse(true, 'Order placed', order));
};

export const trackOrder = async (req: AuthRequest, res: Response) => {
  const order = await Order.findById(req.params.orderId);
  res.json(apiResponse(true, 'Order status', order));
};

export const orderHistory = async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ customerId: req.user?.userId }).sort({ createdAt: -1 });
  res.json(apiResponse(true, 'Order history', orders));
};
