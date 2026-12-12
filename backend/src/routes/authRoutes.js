import { Router } from 'express';
import { AuthController } from '../controllers/authController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = Router();

router.post('/login', AuthController.login);
router.post('/register', AuthController.register);
router.get('/me', authenticateToken, AuthController.me);
router.get('/users', authenticateToken, authorizeRoles('admin', 'staff'), AuthController.getAllUsers);
router.put('/users/:id', authenticateToken, authorizeRoles('admin'), AuthController.updateUser);
router.delete('/users/:id', authenticateToken, authorizeRoles('admin'), AuthController.deleteUser);

export default router;
