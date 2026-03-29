// MongoDB connection utility

const MONGODB_URI = process.env.CONNECTION_STRING || "";

if (!MONGODB_URI && process.env.NODE_ENV === "production") {
  console.warn("CONNECTION_STRING not set — blog analytics will be unavailable");
}

interface MongooseCache {
  conn: typeof import("mongoose") | null;
  promise: Promise<typeof import("mongoose")> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.mongooseCache ?? {
  conn: null,
  promise: null,
};

if (!globalThis.mongooseCache) {
  globalThis.mongooseCache = cached;
}

export async function connectDB() {
  if (!MONGODB_URI) {
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    // Dynamically import mongoose so the app doesn't crash when it's not installed
    try {
      const mongoose = await import("mongoose");
      cached.promise = mongoose.default
        .connect(MONGODB_URI, {
          bufferCommands: false,
        })
        .then(() => mongoose);
    } catch {
      console.warn("mongoose not installed — run `pnpm add mongoose`");
      return null;
    }
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
