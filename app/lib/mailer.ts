import nodemailer from "nodemailer";

export const sendOTPEmail = async (email: string, otp: string) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"OTP Service" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Your OTP Code",
      html: `
        <h2>Your OTP Code</h2>
        <p><b>${otp}</b></p>
        <p>This OTP is valid for 5 minutes.</p>
      `,
    });

    console.log("✅ Email sent:", info.messageId);

  } catch (error) {
    console.error("❌ EMAIL ERROR:", error);
  }
};