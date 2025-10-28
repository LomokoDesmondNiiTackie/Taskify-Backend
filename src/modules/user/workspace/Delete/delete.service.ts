import { prisma } from "../../../../config/prisma.db.serveless";

export const handleDeleteWorkspace = async (id: string) => {
  // Check if workspace exists
  const existingWorkspace = await prisma.workspace.findUnique({
    where: { id },
  });

  if (!existingWorkspace) {
    return { workspace: null, message: "Workspace ID does not exist" };
  }

  // If it exists delete workspace
  await prisma.workspace.delete({
    where: { id },
  });
  

  return {message: "Workspace deleted successfully"};
};
