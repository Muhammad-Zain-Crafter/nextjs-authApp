"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useState } from "react";

export default function Profile() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.replace("/login");
    } catch (error: any) {
      console.error("Error occurred while logging out:", error);
      toast.error(error.message || "An error occurred while logging out");
    } finally {
    }
  };
  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data);
    setData(res.data.data);
  };
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="">Profile</h1>
      <h2>id: {data?._id}</h2>

      <h2>Name: {data?.name}</h2>
      <h2>Email: {data?.email}</h2>
      <button
        onClick={logout}
        className="border border-gray-700 px-2 py-1 cursor-pointer mt-4"
      >
        Logout
      </button>
      <button
        onClick={getUserDetails}
        className="border border-gray-700 px-2 py-1 cursor-pointer mt-4"
      >
        Get User Details
      </button>
    </div>
  );
}
