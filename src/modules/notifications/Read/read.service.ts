import { prisma } from "../../../config/prisma.db.serveless";

export const handleReadNotification = async (userId: string, notificationId: string) => {
  // Check if notification exists
  const existingNotification = await prisma.notification.findMany({
    where: { userId: userId },
      orderBy: { createdAt: 'desc' },
      take: 30,
  });

  if (!existingNotification) {
    return { notification: null, message: "Notification does not exist" };
  }


  return { message: "Notification retrieved successfully", existingNotification };
};

