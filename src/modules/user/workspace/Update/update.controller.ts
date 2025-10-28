import { Request, Response } from "express";
import { handleUpdateWorkspace } from "./update.service";   

export const updateWorkspace = async (req: Request, res: Response) => {
  // Extract id, name, and description from request body
  const { id, name, description } = req.body;
  // Call the workspace service to handle workspace update logic
  const result = await handleUpdateWorkspace(id, name, description);
  // Send response back to client
  res.status(200).json(result);
};
