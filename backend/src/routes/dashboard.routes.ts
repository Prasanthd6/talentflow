import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import * as dashboardController from '../controllers/dashboard.controller';

const router = Router();

router.use(authenticate);

router.get('/stats', dashboardController.getStats);
router.get('/funnel', dashboardController.getFunnel);
router.get('/metrics', dashboardController.getMetrics);
router.get('/recent-activity', dashboardController.getRecentActivity);

export default router;
