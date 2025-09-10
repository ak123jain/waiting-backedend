import nodemailer from "nodemailer";

export const sendEmail = async ({ to, subject, html }) => {
  try {
    // 1. Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // or use host/port for other providers
      auth: {
        user: process.env.SMTP_USER, // Gmail address
        pass: process.env.SMTP_PASS, // Gmail App Password
      },
    });

    // 2. Send mail
    const info = await transporter.sendMail({
      from: `"My App" <${process.env.SMTP_USER}>`, // sender
      to,      // recipient
      subject, // subject
      html,    // email body
    });

    console.log("✅ Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw new Error("Email could not be sent");
  }
};
