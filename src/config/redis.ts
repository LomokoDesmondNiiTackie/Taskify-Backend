import Redis from "ioredis";
import { ENV } from "./env";

export const redis = new Redis(ENV.REDIS_URL, {enableAutoPipelining: true,});

redis.on("connect", () => console.log("✅ Redis connected"));
redis.on("error", (err: string) => console.error("❌ Redis error:", err));
