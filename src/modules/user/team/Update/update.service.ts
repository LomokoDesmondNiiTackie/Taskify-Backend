import { prisma } from "../../../../config/prisma.db.serveless";

export const handleUpdateTeam = async (id: string,name?: string,description?: string,members?: string[]) => {
  // Check if team exists
  const existingTeam = await prisma.team.findUnique({
    where: { id },
  });

  if (!existingTeam) {
    return { team: null, message: "Team ID does not exist" };
  }

  // Dynamically build update data (only include provided fields)
  const updateData: Record<string, any> = {};
  if (name !== undefined && name !== null) updateData.name = name;
  if (description !== undefined && description !== null) updateData.description = description;
  if (members !== undefined && members !== null) updateData.members = members;

  // Handle case where nothing is provided
  if (Object.keys(updateData).length === 0) {
    return { team: existingTeam, message: "No data provided for update" };
  }

  // Update team with partial data
  const team = await prisma.team.update({
    where: { id },
    data: updateData,
    include: {
      workspace: true,},
  });

  return {message: "Team updated successfully",team};
};
