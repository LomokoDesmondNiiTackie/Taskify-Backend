import { inngest } from "../config/inngest";
import { Events } from "./event.index";

export const dailyReminder = inngest.createFunction(
  { id: "daily-reminder", name: "Daily Task Reminder" },
  { event: Events.DAILY_REMINDER },
  async ({ event, step }) => {
    const { email, taskName, dueDate } = event.data;

    await step.run("Send Reminder", async () => {
      console.log(`Reminder sent to ${email} for task "${taskName}" due ${dueDate}`);
    });

    return { status: "Reminder email sent" };
  }
);
