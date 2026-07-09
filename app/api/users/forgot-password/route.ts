import { NextResponse, NextRequest } from "next/server";
import { connectDB } from "@/dbConfig/db";
import { User } from "@/models/userModel";
import crypto from "crypto";

connectDB();

export async function POST(request: NextRequest) {
  const reqBody = await request.json();
  const { email } = reqBody;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    // Generate token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // hash token before save
    const hashToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Save token and expiry to user
    user.forgotPasswordToken = hashToken;
    user.forgotPasswordTokenExpiry = new Date(Date.now() + 3600000); // 1 hour
    await user.save();

    return NextResponse.json(
      { message: "Password updated successfully", resetToken },
      {
        status: 200,
      },
    );
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
