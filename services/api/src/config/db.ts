import mongoose from 'mongoose';
import { env } from './env';

export const connectDB = async () => {
  if (!env.mongoUri) throw new Error('MONGO_URI missing');
  await mongoose.connect(env.mongoUri);
};
