import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env.js';
import { attachMockAuth } from './middleware/auth.middleware.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiRouter } from './routes/index.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(
    helmet({
      crossOriginResourcePolicy: false,
    }),
  );
  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 600,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );
  app.use(
    cors({
      origin: env.corsOrigins.length > 0 ? env.corsOrigins : true,
    }),
  );

  app.use(express.json({ limit: '2mb' }));
  app.use(attachMockAuth);
  app.use('/api', apiRouter);
  app.use((_request, response) => {
    response.status(404).json({
      ok: false,
      error: 'Route not found.',
    });
  });
  app.use(errorHandler);

  return app;
}
