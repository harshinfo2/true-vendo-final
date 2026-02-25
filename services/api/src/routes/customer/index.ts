import { Router } from 'express';
import {
  addToCart,
  browseProducts,
  browseShops,
  orderHistory,
  placeOrder,
  trackOrder
} from '../../controllers/customerController';

const router = Router();
router.get('/shops', browseShops);
router.get('/shops/:shopId/products', browseProducts);
router.post('/cart', addToCart);
router.post('/orders', placeOrder);
router.get('/orders/:orderId/track', trackOrder);
router.get('/orders', orderHistory);

export default router;
