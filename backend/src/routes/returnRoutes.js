import { Router } from 'express';
import { ReturnController } from '../controllers/returnController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticateToken, authorizeRoles('admin', 'staff'), ReturnController.getAll);
router.post('/', authenticateToken, authorizeRoles('admin', 'staff'), ReturnController.processReturn);

export default router;
