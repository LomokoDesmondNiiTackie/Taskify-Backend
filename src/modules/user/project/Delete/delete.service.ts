import { prisma } from "../../../../config/prisma.db.serveless";

export const handleDeleteProject = async (id: string) => {
  // Check if project exists
  const existingProject = await prisma.project.findUnique({
    where: { id },
  });

  if (!existingProject) {
    return { project: null, message: "Project ID does not exist" };
  }

  // Delete the project
  await prisma.project.delete({
    where: { id },
  });

  return {message: "Project deleted successfully"};
};
  