import {connectDB} from "@/dbConfig/db"
import {User} from "@/models/userModel"
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import { sendEmail } from "@/helper/mailer"

connectDB();
export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json()
        const {username, email, password} = reqBody;

        console.log(reqBody);
        if (!username || !email || !password) {
            return NextResponse.json(
                {error: "Please fill all the fields"},
                {status: 400}
            )
        }
        const user = await User.findOne({email})
        if (user) {
            return NextResponse.json(
                {error: "user already exists"},
                {status: 400}
            )
        }
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const newUser =new User({
            username,
            email,
            password: hashedPassword
        })
        const savedUser = await newUser.save();

        await sendEmail({ email, emailType: "VERIFY", userid: savedUser._id });

        return NextResponse.json(
            {
                Message: "User created successfully",
                status: 201,
                success: true,
                newUser: {
                    username: newUser.username,
                    email: newUser.email,
                    id: newUser._id
                }
            }
        )

    } catch (error: any) {
        return NextResponse.json(
        {error: error.message},
        {status: 500}
    )}

}