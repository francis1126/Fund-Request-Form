import { Router } from 'express';
import {
  uploadDocument,
  getDocumentsByFundRequestId,
  deleteDocument,
} from './file.controller';

const router = Router();

router.post('/', uploadDocument);
router.get('/fund-request/:fundRequestId', getDocumentsByFundRequestId);
router.delete('/:id', deleteDocument);

export default router;
