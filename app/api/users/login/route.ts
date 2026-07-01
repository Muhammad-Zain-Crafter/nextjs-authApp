import {connectDB} from "@/dbConfig/db"
import {User} from "@/models/user.model"
import { NextRequest, NextResponse } from "next/server"
import bcryptjs from "bcryptjs"

connectDB();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const [email, password] = reqBody;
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
                {error: "user does not exist"},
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

    }
    catch(error) {

    }

}