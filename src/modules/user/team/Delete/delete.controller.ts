import { Request, Response } from "express";
import { handleDeleteTeam } from "./delete.service";   

export const deleteTeam = async (req: Request, res: Response) => {
  // Extract id from request body
  const { id } = req.body;
  // Call the team service to handle team delete logic
  const result = await handleDeleteTeam(id);
  // Send response back to client
  res.status(200).json(result);
};
