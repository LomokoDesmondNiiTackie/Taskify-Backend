import { prisma } from "../../../../config/prisma.db.serveless";

export const handleDeleteTask = async (id: string) => {
  // Check if task exists
  const existingTask = await prisma.task.findUnique({
    where: { id },
  });

  if (!existingTask) {
    return { task: null, message: "Task ID does not exist" };
  }

  // If it exists delete task
  await prisma.task.delete({
    where: { id },
  });

  return {message: "Task deleted successfully"};
};
