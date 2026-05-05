import { Router } from 'express';
import {
  getAllFundRequests,
  getFundRequestById,
  getMyFundRequests,
  createFundRequest,
  updateFundRequest,
  deleteFundRequest,
  getFundRequestsByStatus,
} from './fundRequest.controller';

const router = Router();

router.get('/', getAllFundRequests);
router.get('/my', getMyFundRequests);
router.get('/status/:status', getFundRequestsByStatus);
router.get('/:id', getFundRequestById);
router.post('/', createFundRequest);
router.put('/:id', updateFundRequest);
router.delete('/:id', deleteFundRequest);

export default router;
