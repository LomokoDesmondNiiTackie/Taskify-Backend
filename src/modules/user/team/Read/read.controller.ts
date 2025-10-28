import { Request, Response } from "express";
import { handleReadTeam } from "./read.service";   

export const readTeam = async (req: Request, res: Response) => {
  // Extract workspaceId from request params
  const { workspaceId } = req.params;
  // Call the team service to handle team reading logic
  const result = await handleReadTeam(workspaceId);
  // Send response back to client
  res.status(200).json(result);
};
