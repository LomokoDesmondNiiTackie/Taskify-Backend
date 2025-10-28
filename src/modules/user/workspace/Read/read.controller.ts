import { Request, Response } from "express";
import { handleReadWorkspace } from "./read.service";   

export const readWorkspace = async (req: Request, res: Response) => {
  // Extract userId from request params
  const { userId } = req.params;
  // Call the workspace service to handle workspace reading logic
  const result = await handleReadWorkspace(userId);
  // Send response back to client
  res.status(200).json(result);
};
