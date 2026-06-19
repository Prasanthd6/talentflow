import './types/express';
import { createApp } from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';
import { logger } from './utils/logger';

const startServer = async (): Promise<void> => {
  const app = createApp();

  // Start HTTP server first so health checks are available immediately
  app.listen(env.PORT, () => {
    logger.info(`TalentFlow API running on http://localhost:${env.PORT}`);
    logger.info(`Environment: ${env.NODE_ENV}`);
    logger.info(`Health check: http://localhost:${env.PORT}/api/v1/health`);
  });

  // Connect to MongoDB in the background — set MONGODB_URI to your Atlas cluster
  try {
    await connectDatabase();
  } catch {
    logger.warn(
      'API is running without MongoDB. Set MONGODB_URI in backend/.env to your MongoDB Atlas connection string.'
    );
  }
};

startServer();
