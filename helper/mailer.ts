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
  } catch (error: any) {
    throw new error("Error sending email");
  }
};
