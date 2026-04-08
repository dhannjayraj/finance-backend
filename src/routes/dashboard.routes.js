import express from 'express';
import dashboardController from '../controllers/dashboard.controller.js';
import { authMiddleware } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = express.Router();

router.get('/', authMiddleware, authorize('admin', 'analyst'), dashboardController.getDashboard);

export default router;