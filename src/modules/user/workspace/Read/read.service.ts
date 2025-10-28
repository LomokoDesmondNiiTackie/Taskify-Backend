import { prisma } from "../../../../config/prisma.db.serveless";

export const handleReadWorkspace = async (userId: string) => {
  // Read all workspace for a user from database if workspace exists
  const workspaces = await prisma.workspace.findMany({
    where: {
      userId: userId,
    },
  });

  // If no workspaces found, return null
  if (!workspaces || workspaces.length === 0) {
    return { workspaces: null, message: "No workspaces found" };
  }

  return { workspaces, message: "Workspaces retrieved successfully" };
};
    