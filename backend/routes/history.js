import express from 'express';
import { getUserHistory, getItemHistory } from '../controllers/historyController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Защищенные маршруты
router.use(authenticateToken);

router.get('/', getUserHistory);
router.get('/item/:itemId', getItemHistory);

export default router;