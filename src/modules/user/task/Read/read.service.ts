import { prisma } from "../../../../config/prisma.db.serveless";

export const handleReadTask = async (projectId: string) => {
  // Read all tasks for a project from database if project exists
  const tasks = await prisma.task.findMany({
    where: {
      projectId: projectId,
    },
  });

  // If no tasks found, return null
  if (!tasks || tasks.length === 0) {
    return { tasks: null, message: "No tasks found" };
  }

  return { tasks, message: "Tasks retrieved successfully" };
};
    