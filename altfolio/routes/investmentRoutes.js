import express from 'express';
import {
  getInvestments,
  getInvestment,
  createInvestment,
  updateInvestment,
  deleteInvestment,
  getStats,
} from '../controllers/investmentController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/stats/summary', getStats);

router.get('/', getInvestments);
router.get('/:id', getInvestment);
router.post('/', authorize('admin'), createInvestment);
router.put('/:id', authorize('admin'), updateInvestment);
router.delete('/:id', authorize('admin'), deleteInvestment);

export default router;
