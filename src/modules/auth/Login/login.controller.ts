import { Request, Response } from "express";
import { handleLogin } from "./login.service";

export const loginUser = async (req: Request, res: Response) => {
  // Extract email and password from request body
  const { email, password } = req.body;
  // Call the login service to handle login logic
  const result = await handleLogin(email, password);
  // Send response back to client
  res.status(200).json(result);
};
