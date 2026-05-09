import mongoose from "mongoose";
import { env } from "@/lib/env";

type MongooseCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var __mongooseCache__: MongooseCache | undefined;
}

const globalCache = globalThis.__mongooseCache__ ?? {
  connection: null,
  promise: null,
};

globalThis.__mongooseCache__ = globalCache;

export async function connectToDatabase() {
  if (!env.mongodbUri) {
    throw new Error("Missing required environment variable: MONGODB_URI");
  }

  if (globalCache.connection) {
    return globalCache.connection;
  }

  if (!globalCache.promise) {
    globalCache.promise = mongoose.connect(env.mongodbUri, {
      dbName: env.mongodbDbName,
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    });
  }

  try {
    globalCache.connection = await globalCache.promise;
    return globalCache.connection;
  } catch (error) {
    globalCache.promise = null;
    globalCache.connection = null;
    throw error;
  }
}
