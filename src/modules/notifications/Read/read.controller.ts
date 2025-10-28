import { Request, Response } from "express";
import { handleReadNotification } from "./read.service";   

export const readNotification = async (req: Request, res: Response) => {
  // Extract userId and notificationId from request body
  const { userId, notificationId } = req.body;
  // Call the notification service to handle notification reading logic
  const result = await handleReadNotification(userId, notificationId);
  // Send response back to client
  res.status(200).json(result);
};
