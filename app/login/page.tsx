"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {toast} from "react-hot-toast";
import axios from "axios";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });
  const onLogin = async () => {
    try {
        setLoading(true);
        const response = await axios.post("/api/users/login", user);
        console.log("login success", response.data);
        toast.success("Login success")
        router.replace("/profile")


    } catch (error: any) {
      console.log("login failed", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {}, [user]);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen py-2">
      <h1 className="text-blue-700 text-lg font-bold">Login</h1>
      <br></br>
      <label htmlFor="email">email</label>
      <input
        className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
        id="email"
        value={user.email}
        required={true}
        type="email"
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        placeholder="email"
      />

      <label htmlFor="password">password</label>
      <input
        className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
        id="password"
        value={user.password}
        required={true}
        type="password"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        placeholder="password"
      />
      <br></br>
      <button
        className="cursor-pointer border border-gray-700 px-2 py-1"
        onClick={onLogin}
      >
        Login
      </button>
      <p className="">Don't have an account</p>
      <button className="cursor-pointer border border-gray-700 px-2 py-1">
        <Link href="/signup">Signup</Link>
      </button>
    </div>
  );
}
