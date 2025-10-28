import { Request, Response } from "express";
import { handleDeleteTask } from "./delete.service";   

export const deleteTask = async (req: Request, res: Response) => {
  // Extract id from request body
  const { id } = req.body;
  // Call the task service to handle workspace delete logic
  const result = await handleDeleteTask(id);
  // Send response back to client
  res.status(200).json(result);
};
