import { prisma } from "../../../../config/prisma.db.serveless";

export const handleUpdateProject = async (id: string,name?: string,description?: string) => {
  // Check if project exists
  const existingProject = await prisma.project.findUnique({
    where: { id },
  });

  if (!existingProject) {
    return { project: null, message: "Project ID does not exist" };
  }

  // Dynamically build update data (only include provided fields)
  const updateData: Record<string, any> = {};
  if (name !== undefined && name !== null) updateData.name = name;
  if (description !== undefined && description !== null) updateData.description = description;

  // Handle case where nothing is provided
  if (Object.keys(updateData).length === 0) {
    return { project: existingProject, message: "No data provided for update" };
  }

  // Update workspace with partial data
  const project = await prisma.project.update({
    where: { id },
    data: updateData,
    include: {
        workspace: true,
    },
  });

  return {message: "Project updated successfully",project};
};
