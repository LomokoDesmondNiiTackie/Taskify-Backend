import { Request, Response } from "express";
import { handleCreateProject } from "./create.service";   

export const createProject = async (req: Request, res: Response) => {
  // Extract name, description and workspaceId from request body
  const { name, description, workspaceId, userId } = req.body;
  // Call the workspace service to handle workspace creation logic
  const result = await handleCreateProject(name, description, workspaceId, userId);
  // Send response back to client
  res.status(200).json(result);
};
