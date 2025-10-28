import { inngest } from "../config/inngest";
import { Events } from "./event.index";
import { sendEmail } from "./email";

export const sendEmailAlert = inngest.createFunction(
  { id: "send-email-alert", name: "Send Email Alert" },
  { event: Events.SEND_EMAIL_ALERT },
  async ({ event, step }) => {
     const {from, to, subject, message } = event.data;

    await step.run("Send Email via Resend", async () => {
      await sendEmail({
        from: from,
        to: to,
        subject: subject,
        message: message
      });
    });

    return { status: "Email alert sent" };
  }
);
