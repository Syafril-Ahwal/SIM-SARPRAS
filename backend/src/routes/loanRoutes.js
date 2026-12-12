import { Router } from 'express';
import { LoanController } from '../controllers/loanController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticateToken, LoanController.getAll);
router.get('/:id', authenticateToken, LoanController.getById);
router.post('/', authenticateToken, LoanController.create);
router.put('/:id/status', authenticateToken, authorizeRoles('admin', 'staff'), LoanController.updateStatus);

export default router;
