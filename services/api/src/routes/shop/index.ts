import { Router } from 'express';
import {
  addProduct,
  deleteProduct,
  editProduct,
  requestPayout,
  shopEarnings,
  updateOrderDecision
} from '../../controllers/shopController';

const router = Router();
router.post('/products', addProduct);
router.patch('/products/:productId', editProduct);
router.delete('/products/:productId', deleteProduct);
router.patch('/orders/:orderId/decision', updateOrderDecision);
router.get('/earnings', shopEarnings);
router.post('/payouts/request', requestPayout);

export default router;
