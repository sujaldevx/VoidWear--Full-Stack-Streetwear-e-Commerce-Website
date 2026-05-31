import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;
if (!MONGODB_URI) throw new Error('Define MONGODB_URI in .env.local');

/* eslint-disable no-var */
declare global { var _mongooseCache: { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null } }

const cache = global._mongooseCache ?? (global._mongooseCache = { conn: null, promise: null });

export default async function connectDB() {
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
  }
  try {
    cache.conn = await cache.promise;
  } catch (e) {
    cache.promise = null;
    throw e;
  }
  return cache.conn;
}
