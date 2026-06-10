import { Router } from 'express';
import { getSession } from '../controllers/session.controller.js';

export const sessionRouter = Router();

sessionRouter.get('/', getSession);
