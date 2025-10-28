import { Request, Response } from "express";
import { handleDeleteWorkspace } from "./delete.service";   

export const deleteWorkspace = async (req: Request, res: Response) => {
  // Extract id from request body
  const { id } = req.body;
  // Call the workspace service to handle workspace delete logic
  const result = await handleDeleteWorkspace(id);
  // Send response back to client
  res.status(200).json(result);
};
