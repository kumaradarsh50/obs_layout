import { Router } from 'express';
import { getPlans } from '../controllers/billing.controller.js';

export const billingRouter = Router();

billingRouter.get('/plans', getPlans);
