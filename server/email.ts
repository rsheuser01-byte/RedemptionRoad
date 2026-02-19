import nodemailer from "nodemailer";
import type { InsertContactSubmission } from "@shared/schema";

const CONTACT_EMAIL = "george.recoveryconsultants@gmail.com";

function getTransporter() {
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!appPassword) {
    return null;
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: CONTACT_EMAIL,
      pass: appPassword,
    },
  });
}

export async function sendContactFormEmail(data: InsertContactSubmission): Promise<boolean> {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn("[EMAIL] GMAIL_APP_PASSWORD not set - contact form emails will not be sent");
    return false;
  }
  console.log("[EMAIL] Sending contact form email to", CONTACT_EMAIL);

  const situationLabels: Record<string, string> = {
    myself: "Seeking help for myself",
    family: "Seeking help for a family member",
    information: "General information",
    crisis: "Crisis situation",
  };

  const situationLabel = situationLabels[data.situation] || data.situation;

  const html = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
    <p><strong>How can we help:</strong> ${situationLabel}</p>
    <p><strong>Message:</strong></p>
    <p>${data.message.replace(/\n/g, "<br>")}</p>
  `;

  try {
    const info = await transporter.sendMail({
      from: CONTACT_EMAIL,
      to: CONTACT_EMAIL,
      replyTo: data.email,
      subject: `Contact Form: ${data.firstName} ${data.lastName} - ${situationLabel}`,
      html,
    });
    console.log("[EMAIL] Email sent successfully. Message ID:", info.messageId);
    return true;
  } catch (err) {
    console.error("[EMAIL] Failed to send contact form email:", err);
    if (err instanceof Error) {
      console.error("[EMAIL] Error message:", err.message);
      console.error("[EMAIL] Error stack:", err.stack);
    }
    return false;
  }
}
