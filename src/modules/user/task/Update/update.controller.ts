import { Request, Response } from "express";
import { handleUpdateTask } from "./update.service";   

export const updateTask = async (req: Request, res: Response) => {
  // Extract id, name, and description from request body
  const { id, status } = req.body;
  // Call the task service to handle task update logic
  const result = await handleUpdateTask(id, status);
  // Send response back to client
  res.status(200).json(result);
};
