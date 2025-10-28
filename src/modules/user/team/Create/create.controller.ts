import { Request, Response } from "express";
import { handleCreateTeam } from "./create.service";   

export const createTeam = async (req: Request, res: Response) => {
  // Extract name, description and userId from request body
  const { workspaceId, name, description, userId, memberIds } = req.body;
  // Call the team service to handle workspace creation logic
  const result = await handleCreateTeam(workspaceId, name, description, userId, memberIds);
  // Send response back to client
  res.status(200).json(result);
};
