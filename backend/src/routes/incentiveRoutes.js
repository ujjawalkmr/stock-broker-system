import express from 'express';
import { getIncentivesDashboardMetric } from '../controllers/incentiveController.js';

const router = express.Router();


router.get('/', getIncentivesDashboardMetric);

export default router;