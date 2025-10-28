import { prisma } from "../../../config/prisma.db.serveless";

export const handleAsReadNotification = async (id: string) => {
  // Check if notification exists
  const existingNotification = await prisma.notification.findUnique({
    where: { id: id },
  });

  if (!existingNotification) {
    return { notification: null, message: "Notification does not exist" };
  }
    // Update notification status to 'read'
  await prisma.notification.update({
    where: { id: id },
    data: { isRead: true },
  });

  return { message: "Notification marked as read successfully", existingNotification };
};

