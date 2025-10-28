if (!process.env.JWT_SECRET) {
  throw new Error("❌ Missing environment variable: JWT_SECRET");
}

if (!process.env.DATABASE_URL) {
  throw new Error("❌ Missing environment variable: DATABASE_URL");
}

// Optionally check Redis URL too
if (!process.env.REDIS_URL) {
  console.warn("⚠️  REDIS_URL not set, defaulting to localhost");
}

export const ENV = {
  JWT_SECRET: process.env.JWT_SECRET,
  DATABASE_URL: process.env.DATABASE_URL,
  REDIS_URL: process.env.REDIS_URL || "redis://localhost:6379",
};
