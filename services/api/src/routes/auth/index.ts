import { Router } from 'express';
import { login, logout, register } from '../../controllers/authController';
import { validate } from '../../middlewares/validate';
import { loginSchema, registerSchema } from '../../validators/authValidators';

const router = Router();
router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/logout', logout);

export default router;
