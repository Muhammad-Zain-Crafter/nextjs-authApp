import { getDataFromToken } from "@/helper/getDataFromToken";
import {NextRequest, NextResponse} from "next/server";
import {User} from "@/models/userModel";

import {connectDB} from "@/dbConfig/db";

connectDB();

export async function GET(request: NextRequest) {
    try {
        const userId = await getDataFromToken(request);
        const user = await User.findById({_id: userId}).select("-password");
        return NextResponse.json({
            message: "User fetched successfully",
            data: user
        })
    } catch(error) {
        return NextResponse.json({
            message: "Error fetching user",
            error: error
        })
    }
}
