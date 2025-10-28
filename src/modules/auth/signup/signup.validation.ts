import z from "zod";
import { Request, Response, NextFunction } from "express";

// Define the schema for signup validation
// Email must be valid and password must be at least 8 characters, contains letters,numbers and special characters
const signupSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter")
    .regex(/\d/, "Password must contain at least one number")
    .regex(/[\W_]/, "Password must contain at least one special character"),
  confirmPassword: z.string().min(8, "Confirm Password must be at least 8 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const validateSignup = (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate request body against the schema
    signupSchema.parse(req.body);
    next();
  } catch (err) {
    // Handle validation errors
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: err });
    } else {
      res.status(500).json({ error: "Internal server error" });
    }
  }
};
