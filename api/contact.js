import nodemailer from "nodemailer";
import { randomUUID } from "crypto";

const CONTACT_EMAIL = "george.recoveryconsultants@gmail.com";

const SITUATION_LABELS = {
  myself: "Seeking help for myself",
  family: "Seeking help for a family member",
  information: "General information",
  crisis: "Crisis situation",
};

function validateContactData(body) {
  const { firstName, lastName, email, phone, situation, message } = body;
  if (!firstName || !lastName || !email || !situation || !message) {
    throw new Error("Missing required fields");
  }
  const validSituations = ["myself", "family", "information", "crisis"];
  if (!validSituations.includes(situation)) {
    throw new Error("Invalid situation");
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new Error("Invalid email address");
  }
  return { firstName, lastName, email, phone: phone || null, situation, message };
}

async function sendContactFormEmail(data) {
  const appPassword = process.env.GMAIL_APP_PASSWORD;
  if (!appPassword) {
    console.warn("[EMAIL] GMAIL_APP_PASSWORD not set");
    return false;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: CONTACT_EMAIL,
      pass: appPassword,
    },
  });

  const situationLabel = SITUATION_LABELS[data.situation] || data.situation;
  const html = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
    <p><strong>How can we help:</strong> ${situationLabel}</p>
    <p><strong>Message:</strong></p>
    <p>${String(data.message).replace(/\n/g, "<br>")}</p>
  `;

  await transporter.sendMail({
    from: CONTACT_EMAIL,
    to: CONTACT_EMAIL,
    replyTo: data.email,
    subject: `Contact Form: ${data.firstName} ${data.lastName} - ${situationLabel}`,
    html,
  });
  return true;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  try {
    const validatedData = validateContactData(req.body);
    await sendContactFormEmail(validatedData);

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully. We will contact you soon.",
      id: randomUUID(),
    });
  } catch (error) {
    if (error.message === "Missing required fields" || error.message === "Invalid situation" || error.message === "Invalid email address") {
      return res.status(400).json({
        success: false,
        message: "Please check your form data",
        errors: [{ message: error.message }],
      });
    }
    console.error("Contact submission error:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while sending your message. Please try again.",
    });
  }
}
