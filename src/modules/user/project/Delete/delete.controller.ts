import { Request, Response } from "express";
import { handleDeleteProject } from "./delete.service";   

export const deleteProject = async (req: Request, res: Response) => {
  // Extract id from request body
  const { id } = req.body;
  // Call the project service to handle project delete logic
  const result = await handleDeleteProject(id);
  // Send response back to client
  res.status(200).json(result);
};
