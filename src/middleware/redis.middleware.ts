// middleware/redis.middleware.ts
import { Prisma } from "@prisma/client";
import { redis } from "../config/redis";
import { prisma } from "../config/prisma.db.serveless";

export type UserWithRelations = Prisma.UserGetPayload<{
  include: {
    workspaces: true;
    projects: true;
    teams: true;
    createdTasks: true;
    comments: true;
    notifications: true;
  };
}>;

// Config
const CACHE_TTL = 600; // 10 minutes
const LAZY_REFRESH_THRESHOLD = 120; // Refresh if < 2 mins left

// Fetch user from Redis with background lazy refresh if TTL is low.
export const userRedisCache = async (email: string,userData?: UserWithRelations): Promise<UserWithRelations | null> => {
  const cacheKey = `userEmail:${email}`;

  // Try to get from cache if cache key exist
  const cached = await redis.get(cacheKey);

  if (cached) {
    const user = JSON.parse(cached) as UserWithRelations;

    // Get remaining TTL (in seconds)
    const ttl = await redis.ttl(cacheKey);

    // Lazy refresh if TTL is below threshold in background
    if (ttl > 0 && ttl < LAZY_REFRESH_THRESHOLD) {
      refreshUserCache(email).catch((err) =>
        console.error("Lazy refresh failed:", err)
      );
    }

    return user;
  }

  // If no cache key and userData provided, write it
  if (userData) {
    await redis.set(cacheKey, JSON.stringify(userData), "EX", CACHE_TTL);
    return userData;
  }

  return null;
};

//Refresh user cache from DB asynchronously
export const refreshUserCache = async (email: string): Promise<void> => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      workspaces: true,
      projects: true,
      teams: true,
      createdTasks: true,
      comments: true,
      notifications: true,
    },
  });

  if (user) {
    await redis.set(`userEmail:${email}`, JSON.stringify(user), "EX", CACHE_TTL);
    console.log(`[CACHE REFRESH] User ${email} cache refreshed.`);
  }
};
