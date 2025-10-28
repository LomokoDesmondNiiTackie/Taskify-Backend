import { prisma } from "../../../../config/prisma.db.serveless";

export const handleCreateWorkspace = async (name: string, description: string, userId: string) => {
  // Check workspace name from database if workspace exists
  const existingWorkspace = await prisma.workspace.findFirst({
    where: {
      name,
    },
  });

  if (existingWorkspace) {
    return { workspace: null, message: "Workspace name already exists" };
  }

  // Create new workspace
  const workspace = await prisma.workspace.create({
    data: {
        name,
        description,
        user:{ connect: { id: userId } } 
        },
    });
  return { message: "Workspace created successfully", workspaceName: workspace.name };
};
