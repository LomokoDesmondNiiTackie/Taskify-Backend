import { Request, Response } from "express";
import { handleReadTask } from "./read.service";   

export const readTask = async (req: Request, res: Response) => {
  // Extract projectId from request params
  const { projectId } = req.params;
  // Call the workspace service to handle workspace reading logic
  const result = await handleReadTask(projectId);
  // Send response back to client
  res.status(200).json(result);
};
