import { Request, Response } from "express";
import { handleReadProject } from "./read.service";   

export const readProject = async (req: Request, res: Response) => {
  // Extract workspaceId from request params
  const { workspaceId } = req.params;
  // Call the project service to handle project reading logic
  const result = await handleReadProject(workspaceId);
  // Send response back to client
  res.status(200).json(result);
};
