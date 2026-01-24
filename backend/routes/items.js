import express from 'express';
import { 
  createItem, 
  getAllItems, 
  getItemById, 
  updateItem, 
  deleteItem, 
  getUserStats,
  upload 
} from '../controllers/collectibleController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Защищенные маршруты
router.use(authenticateToken);

router.post('/', upload.fields([{ name: 'frontImage', maxCount: 1 }, { name: 'backImage', maxCount: 1 }]), createItem);
router.get('/', getAllItems);
router.get('/stats', getUserStats);
router.get('/:id', getItemById);
router.put('/:id', upload.fields([{ name: 'frontImage', maxCount: 1 }, { name: 'backImage', maxCount: 1 }]), updateItem);
router.delete('/:id', deleteItem);

export default router;