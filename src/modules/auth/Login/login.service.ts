// services/auth/handleLogin.ts
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../../config/prisma.db.serveless";
import { userRedisCache, UserWithRelations } from "../../../middleware/redis.middleware";
import { ENV } from "../../../config/env";


export const handleLogin = async (email: string, password: string) => {
  // Get user from Redis
  let user: UserWithRelations | null = await userRedisCache(email);

  // If not found in cache, fetch from DB
  if (!user) {
    user = await prisma.user.findUnique({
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

    if (!user) {
      return { user: null, message: "User not found, please sign up" };
    }

    // Store in cache for future requests
    await userRedisCache(email, user);
  }

  // Validate password
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return { user: null, message: "Invalid credentials" };
  }

  // Generate JWT
  const token = jwt.sign({ userId: user.id, email: user.email },ENV.JWT_SECRET,{ expiresIn: "1h" });

  // Return success response
  return { message: "Login successful", user, token };
};
