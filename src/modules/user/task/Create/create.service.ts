import { prisma } from "../../../../config/prisma.db.serveless";
import { getIO } from "../../../../config/socket";
import { inngest } from "../../../../config/inngest";
import { Events } from "../../../../jobs/event.index";

export const handleCreateTask = async (title: string,description: string, status: string, projectId: string | null, creatorId: string, assigneeId?: string) => {
  const io = getIO();
  // Check if task title already exists under the same project
  const existingTask = await prisma.task.findFirst({
    where: { title, projectId: projectId || undefined },
  });

  if (existingTask) {
    return { success: false, message: "Task title already exists", task: existingTask };
  }

  // Create new task
  const task = await prisma.task.create({
    data: {
      title,
      description,
      status: status || "pending",
      creator: { connect: { id: creatorId } },
      assignee: assigneeId ? { connect: { id: assigneeId } } : undefined,
      project: projectId ? { connect: { id: projectId } } : undefined,
    },
    include: {
      project: true,
      assignee: true,
      creator: true,
    },
  });

  // If assigned, create notification
  if (assigneeId) {
    const notification = await prisma.notification.create({
      data: {
        userId: assigneeId,
        message: `You have been assigned a new task: "${task.title}"`,
        type: "alert",
        meta: { taskId: task.id },
      },
    });

    // Real-time event (ensure socket connection exists)
    io.to(assigneeId).emit("newNotification", notification);
    await inngest.send({
      name: Events.SEND_EMAIL_ALERT,
        data: {
          email: `${task.assignee?.email}`,
          subject: "New Task Assigned",
          message: `You’ve been assigned a new task: ${task.title}`,
        },
    });
  }

  return {
    success: true,
    message: "Task created successfully",
    taskId: task.id,
    taskTitle: task.title,
  };
};
