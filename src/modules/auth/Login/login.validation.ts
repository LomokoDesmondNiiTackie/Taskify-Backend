import { Request, Response, NextFunction } from "express";
import { z } from "zod";

// Define the schema for login validation 
// Email must be valid and password must be at least 8 characters, contains letters,numbers and special characters
const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/\d/, "Password must contain at least one number")
    .regex(/[\W_]/, "Password must contain at least one special character"),
});

export const validateLogin = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate request body against the schema
    loginSchema.parse(req.body);
    next();
  } catch (err) {
    // Handle validation errors
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err });
    } else {
      return res.status(500).json({ error: "Internal server error" });
    }
  }
};
