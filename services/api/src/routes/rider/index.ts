import { Router } from 'express';
import { acceptOrder, riderEarnings, toggleOnline, updateDeliveryStatus } from '../../controllers/riderController';

const router = Router();
router.patch('/availability', toggleOnline);
router.patch('/orders/:orderId/accept', acceptOrder);
router.patch('/orders/:orderId/status', updateDeliveryStatus);
router.get('/earnings', riderEarnings);

export default router;
