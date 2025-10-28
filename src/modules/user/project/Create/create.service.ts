import { prisma } from "../../../../config/prisma.db.serveless";

export const handleCreateProject = async (name: string,description: string,workspaceId: string,userId: string) => {
  if (!workspaceId || !userId) {
    throw new Error("Workspace ID and User ID are required to create a project.");
  }

  const existingProject = await prisma.project.findFirst({
    where: { name, workspaceId },
  });

  if (existingProject) {
    return { project: null, message: "Project name already exists in this workspace" };
  }

  const project = await prisma.project.create({
    data: {
      name,
      description,
      workspace: { connect: { id: workspaceId } },
      user: { connect: { id: userId } },
    },
  });

  return { message: "Project created successfully", projectName: project.name };
};
