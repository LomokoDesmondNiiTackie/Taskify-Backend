import { Response, Request } from "express";
import { handleSignup } from "./signup.service";

export const signupUser = async (req: Request, res: Response) => {
  // Extract email and password from request body
  const { email, password, name } = req.body;
  // Call the signup service to handle signup logic
  const result = await handleSignup(email, password, name);
  // Send response back to client
  res.status(201).json(result);
};