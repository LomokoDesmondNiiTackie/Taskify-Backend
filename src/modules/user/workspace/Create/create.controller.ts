import { Request, Response } from "express";
import { handleCreateWorkspace } from "./create.service";   

export const createWorkspace = async (req: Request, res: Response) => {
  // Extract name, description and userId from request body
  const { name, description, userId } = req.body;
  // Call the workspace service to handle workspace creation logic
  const result = await handleCreateWorkspace(name, description, userId);
  // Send response back to client
  res.status(200).json(result);
};
