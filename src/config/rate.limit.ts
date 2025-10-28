import rateLimit from "express-rate-limit";

// 100 requests per 15 minutes per IP
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // I5 minutes
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  ipv6Subnet: 56,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});
