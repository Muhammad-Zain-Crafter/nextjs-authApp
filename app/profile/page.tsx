"use client"
import axios from "axios";
import { useRouter } from "next/navigation";
import {toast} from "react-hot-toast";

export default function Profile() {
    const router = useRouter();
    
    const logout = async () => {
        try {
            await axios.get("/api/users/logout");
            toast.success("Logout successful");
            router.replace("/login");
        }
        catch (error: any) {
            console.error("Error occurred while logging out:", error);
            toast.error(error.message || "An error occurred while logging out");
        } finally {

        }
    }
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="">
                Profile
            </h1>
            <button onClick={logout}
            className="border border-gray-700 px-2 py-1 cursor-pointer mt-4">
                Logout
            </button>
        </div>
    )
}