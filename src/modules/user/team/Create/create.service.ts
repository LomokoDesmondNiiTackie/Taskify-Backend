import { prisma } from "../../../../config/prisma.db.serveless";

export const handleCreateTeam = async (workspaceId: string,name: string,description: string | undefined, userId: string,memberIds: string[]) => {
  // Verify that the workspace exists
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
  });

  if (!workspace) {
    return { message: "Workspace not found", team: null };
  }

  // Verify that all provided users exist
  const validUsers = await prisma.user.findMany({
    where: { id: { in: memberIds } },
  });

  if (validUsers.length !== memberIds.length) {
    return { message: "One or more user IDs are invalid", team: null };
  }

  // Create team and connect members
  const team = await prisma.team.create({
    data: {
      name,
      description,
      user: { connect: {id: userId} },
      workspace: { connect: { id: workspaceId } },
      members: {
        connect: memberIds.map((id) => ({ id })),
      },
    },
    include: {
      members: true,
      workspace: true,
    },
  });

  return {
    message: "Team created successfully",
    team,
  };
};
