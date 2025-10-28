import { Request, Response } from "express";
import { handleAsReadNotification } from "./asRead.service";   

export const asReadNotification = async (req: Request, res: Response) => {
  // Extract userId from request body
  const { userId } = req.body;
  // Call the notification service to handle notification reading logic
  const result = await handleAsReadNotification(userId);
  // Send response back to client
  res.status(200).json(result);
};
