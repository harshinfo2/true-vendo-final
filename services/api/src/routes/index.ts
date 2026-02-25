import { Router } from 'express';
import authRoutes from './auth';
import customerRoutes from './customer';
import shopRoutes from './shop';
import riderRoutes from './rider';
import adminRoutes from './admin';
import { authorize, protect } from '../middlewares/auth';

const router = Router();
router.use('/auth', authRoutes);
router.use('/customer', protect, authorize('customer'), customerRoutes);
router.use('/shop', protect, authorize('shop'), shopRoutes);
router.use('/rider', protect, authorize('rider'), riderRoutes);
router.use('/admin', protect, authorize('admin'), adminRoutes);

export default router;
