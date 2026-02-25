import { Router } from 'express';
import { analytics, approveShop, blockUser, setCommission } from '../../controllers/adminController';

const router = Router();
router.patch('/shops/:shopId/approve', approveShop);
router.patch('/users/:userId/block', blockUser);
router.patch('/shops/:shopId/commission', setCommission);
router.get('/analytics', analytics);

export default router;
