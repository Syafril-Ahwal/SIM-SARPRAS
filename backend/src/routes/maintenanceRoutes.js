import { Router } from 'express';
import { MaintenanceController } from '../controllers/maintenanceController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticateToken, MaintenanceController.getAll);
router.get('/:id', authenticateToken, MaintenanceController.getById);
router.post('/', authenticateToken, authorizeRoles('admin', 'staff'), MaintenanceController.create);
router.put('/:id', authenticateToken, authorizeRoles('admin', 'staff'), MaintenanceController.update);

export default router;
