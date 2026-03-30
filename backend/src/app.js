import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import bookingsRoutes from './modules/bookings/bookings.routes.js';
import catalogRoutes from './modules/catalog/catalog.routes.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.allowedOrigins
    })
  );
  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.status(200).json({ success: true, message: 'Backend healthy' });
  });

  app.use('/api/bookings', bookingsRoutes);
  app.use('/api/catalog', catalogRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
