import { prisma } from "../../../../config/prisma.db.serveless";

export const handleDeleteTeam = async (id: string) => {
  // Check if Team exists
  const existingTeam = await prisma.team.findUnique({
    where: { id },
  });

  if (!existingTeam) {
    return { workspace: null, message: "Team ID does not exist" };
  }

  // If it exists delete Team
  await prisma.team.delete({
    where: { id },
  }); 

  return {message: "Team deleted successfully"};
};
