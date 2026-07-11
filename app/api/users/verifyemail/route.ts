import { connectDB } from "@/dbConfig/db";
import { NextResponse, NextRequest } from "next/server";
import { User } from "@/models/userModel";

connectDB();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { token } = reqBody;
    console.log(token);

    if (!token) {
      return NextResponse.json({ error: "Invalid token" }, { status: 400 });
    }
    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: new Date() },
    });
    if (!user) {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 400 },
      );
    }

    user.isVerified = true;
    user.verifyToken = undefined; // Clear the token after successful verification
    user.verifyTokenExpiry = undefined; // Clear the expiry after successful verification
    await user.save();

    return NextResponse.json(
      { message: "Email verified successfully", success: true },
      { status: 200 },
    );
    
  } catch (error) {
    return NextResponse.json(
      { error: "An error occurred during email verification" },
      { status: 500 },
    );
  }
}
