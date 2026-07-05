import {connectDB} from "@/dbConfig/db"
import {User} from "@/models/user.model"
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"

connectDB();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email, password } = reqBody;
        console.log(reqBody);

        if (!email || !password) {
            return NextResponse.json(
                {error: "Please fill all the fields"},
                {status: 400}
            )
        }
        const user = await User.findOne({email});
        if (!user) {
            return NextResponse.json(
                {error: "Invalid email or password"},
                {status: 404}
            )
        }
        const validPassword = await bcryptjs.compare(password, user.password);
        if (!validPassword) {
            return NextResponse.json(
                {error: "Invalid password"},
                {status: 400}
            )
        }
        const tokenData = {
            id: user._id,
            username: user.username,
            email: user.email 
        }
        const token = jwt.sign(tokenData, process.env.TOKEN_SECRET as string, {expiresIn: "1d"});
        const response = NextResponse.json({
            message: "Login successful",
            success: true
        }, {status: 200});
        response.cookies.set("token", token,
            {
                httpOnly: true,
            }
        )
        return response
    }
    catch(error) {
        return NextResponse.json(
            {error: "An error occurred while logging in"},
            {status: 500}
        )
    }

}