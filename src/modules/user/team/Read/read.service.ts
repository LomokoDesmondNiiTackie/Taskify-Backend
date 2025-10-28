import { prisma } from "../../../../config/prisma.db.serveless";

export const handleReadTeam = async (workspaceId: string) => {
  // Read all team for a user from database if workspace exists
  const teams = await prisma.team.findMany({
    where: {
      workspaceId: workspaceId,
    },
  });

  // If no team found, return null
  if (!teams || teams.length === 0) {
    return { teams: null, message: "No team found" };
  }

  return { teams, message: "Teams retrieved successfully" };
};
    