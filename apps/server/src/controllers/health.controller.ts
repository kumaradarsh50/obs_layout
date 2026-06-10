import type { RequestHandler } from 'express';
import type { HealthResponse } from '../types/api.types.js';

export const getHealth: RequestHandler = (_request, response) => {
  const payload: HealthResponse = {
    ok: true,
    service: 'miss-evil-overlay-server',
  };

  response.status(200).json(payload);
};
