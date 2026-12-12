import { Router } from 'express';
import { AssetController } from '../controllers/assetController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = Router();

// Public / Authenticated read routes
router.get('/', AssetController.getAll);
router.get('/meta/categories-locations', AssetController.getMetadata);
router.get('/:id', AssetController.getById);

// Protected mutation routes (Admin & Staff)
router.post('/', authenticateToken, authorizeRoles('admin', 'staff'), AssetController.create);
router.put('/:id', authenticateToken, authorizeRoles('admin', 'staff'), AssetController.update);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), AssetController.delete);

export default router;
