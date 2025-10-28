import { prisma } from "../../../../config/prisma.db.serveless";

export const handleUpdateWorkspace = async (id: string,name?: string,description?: string) => {
  // Check if workspace exists
  const existingWorkspace = await prisma.workspace.findUnique({
    where: { id },
  });

  if (!existingWorkspace) {
    return { workspace: null, message: "Workspace ID does not exist" };
  }

  // Dynamically build update data (only include provided fields)
  const updateData: Record<string, any> = {};
  if (name !== undefined && name !== null) updateData.name = name;
  if (description !== undefined && description !== null) updateData.description = description;

  // Handle case where nothing is provided
  if (Object.keys(updateData).length === 0) {
    return { workspace: existingWorkspace, message: "No data provided for update" };
  }

  // Update workspace with partial data
  const workspace = await prisma.workspace.update({
    where: { id },
    data: updateData,
    include: {
        user: true,
        projects: true,
    },
  });

  return {message: "Workspace updated successfully",workspace};
};
