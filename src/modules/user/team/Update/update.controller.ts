import { Request, Response } from "express";
import { handleUpdateTeam } from "./update.service";   

export const updateTeam = async (req: Request, res: Response) => {
  // Extract id, name, and description from request body
  const { id, name, description, members } = req.body;
  // Call the team service to handle team update logic
  const result = await handleUpdateTeam(id, name, description, members);
  // Send response back to client
  res.status(200).json(result);
};
