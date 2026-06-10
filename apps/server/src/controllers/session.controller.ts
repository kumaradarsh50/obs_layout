import type { RequestHandler } from 'express';
import { sessionService } from '../services/session.service.js';

export const getSession: RequestHandler = async (_request, response, next) => {
  try {
    const session = await sessionService.getCurrentUser();
    response.status(200).json(session);
  } catch (error) {
    next(error);
  }
};
