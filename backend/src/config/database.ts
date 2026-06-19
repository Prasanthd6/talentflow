import mongoose from 'mongoose';
import { env } from './env';
import { logger } from '../utils/logger';

// Track connection state for health checks
let isConnected = false;

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    isConnected = true;
    logger.info('MongoDB connected successfully');
  } catch (error) {
    isConnected = false;
    logger.error('MongoDB connection failed', error);
    throw error;
  }

  // Keep health-check flag in sync with driver events
  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    logger.warn('MongoDB disconnected');
  });

  mongoose.connection.on('reconnected', () => {
    isConnected = true;
    logger.info('MongoDB reconnected');
  });
};

export const getDatabaseStatus = (): 'connected' | 'disconnected' => {
  return isConnected && mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
  isConnected = false;
};
