import nodemailer from "nodemailer";
import { User } from "@/models/userModel";
import bcryptjs from "bcryptjs";

export const sendEmail = async ({ email, emailType, userid }: any) => {
  try {
    const hashToken = await bcryptjs.hash(userid.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(
        userid,
        {
          verifyToken: hashToken,
          verifyTokenExpiry: new Date(Date.now() + 3600000), // 1 hour
        },
        { new: true },
      );
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(
        userid,
        {
          forgotPasswordToken: hashToken,
          forgotPasswordTokenExpiry: new Date(Date.now() + 3600000), // 1 hour
        },
        { new: true },
      );
    }
    
    const transporter = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    const mailOption = {
      from: "zain@gmail.com",
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: `<p>Click <a href=${process.env.DOMAIN}${emailType === "VERIFY" ? "verifyemail" : "resetpassword"}?token=${hashToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
      or copy and paste the link in your browser</br>${process.env.DOMAIN}/verifyemail?token=${hashToken}</p>`,
    };
    await transporter.sendMail(mailOption);
  } catch (error: any) {
    throw new error("Error sending email");
  }
};
