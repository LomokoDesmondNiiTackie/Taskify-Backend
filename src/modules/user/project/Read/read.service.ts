import { prisma } from "../../../../config/prisma.db.serveless";

export const handleReadProject = async (workspaceId: string) => {
  // Read all project for a user from database if project exists
  const projects = await prisma.project.findMany({
    where: {
      workspaceId: workspaceId,
    },
  });

  // If no projects found, return null
  if (!projects || projects.length === 0) {
    return { projects: null, message: "No projects found" };
  }

  return { projects, message: "Projects retrieved successfully" };
};
    