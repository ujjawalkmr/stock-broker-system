import express from 'express';
const router = express.Router();
import {getClients,getTrades,getInternalMappingStore} from '../controllers/exchangeController.js';

router.get('/bse/clients', getClients);
router.get('/bse/trades', getTrades);
router.get('/internal/data', getInternalMappingStore);

export default router;