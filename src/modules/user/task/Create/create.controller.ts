import { Request, Response } from "express";
import { handleCreateTask } from "./create.service";   

export const createTask = async (req: Request, res: Response) => {
  // Extract title, description, status and projectId from request body
  const { title, description, status, projectId, creatorId } = req.body;
  // Call the task service to handle task creation logic
  const result = await handleCreateTask(title, description, status, projectId, creatorId);
  // Send response back to client
  res.status(200).json(result);
};
