import express from 'express';
import {getAllTrades} from '../controllers/tradeController.js';

const router = express.Router();

router.get('/', getAllTrades);

export default router;