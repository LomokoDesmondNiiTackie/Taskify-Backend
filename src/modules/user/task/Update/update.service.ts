import { prisma } from "../../../../config/prisma.db.serveless";

export const handleUpdateTask = async (id: string, status: string) => {
  // Check if task exists
  const existingTask = await prisma.task.findUnique({
    where: { id },
  });

  if (!existingTask) {
    return { task: null, message: "Task ID does not exist" };
  }

    // Update task with partial data
  const task = await prisma.task.update({
    where: { id },
    data: {
      status,
    },
    include: {
        project: true,
    },
  });

  return {message: "Task updated successfully",task};
};
