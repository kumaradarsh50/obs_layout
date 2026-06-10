import { Router } from 'express';
import { replaceAsset } from '../controllers/assets.controller.js';
import { uploadImage } from '../middleware/upload.middleware.js';
import { validateUploadRequest } from '../middleware/validateUpload.middleware.js';

export const assetsRouter = Router();

assetsRouter.post(
  '/replace',
  uploadImage.single('file'),
  validateUploadRequest,
  replaceAsset,
);
