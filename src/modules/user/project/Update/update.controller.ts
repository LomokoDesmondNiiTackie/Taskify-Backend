import { Request, Response } from "express";
import { handleUpdateProject } from "./update.service";   

export const updateProject = async (req: Request, res: Response) => {
  // Extract id, name, and description from request body
  const { id, name, description } = req.body;
  // Call the project service to handle project update logic
  const result = await handleUpdateProject(id, name, description);
  // Send response back to client
  res.status(200).json(result);
};
