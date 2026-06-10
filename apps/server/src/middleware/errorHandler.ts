import type { ErrorRequestHandler } from 'express';
import { HttpError, type ApiErrorResponse } from '../types/api.types.js';
import { logger } from '../utils/logger.js';

export const errorHandler: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next,
) => {
  const statusCode = error instanceof HttpError ? error.statusCode : 500;
  const message =
    error instanceof Error ? error.message : 'Unexpected server error.';

  if (statusCode >= 500) {
    logger.error('Unhandled API error', { message });
  }

  const payload: ApiErrorResponse = {
    ok: false,
    error: message,
  };

  response.status(statusCode).json(payload);
};
