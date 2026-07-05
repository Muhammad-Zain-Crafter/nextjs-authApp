"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export default function Signup() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [user, setUser] = React.useState({
    username: "",
    email: "",
    password: "",
  });

  const onSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      console.log("signup success", response.data);
      router.replace("/login");
    } catch (error: any) {
      console.log(error.response?.data);
      toast.error(error.response?.data?.error || "Something went wrong");
      
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {}, [user]);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen py-2 gap-3">
      <h1 className="text-blue-700 text-lg font-bold">Signup</h1>
      <form className="flex flex-col" onSubmit={onSignup}>
        <label htmlFor="username">username</label>
        <input
          className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
          id="username"
          required={true}
          value={user.username}
          type="text"
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="username"
        />
        <br />
        <label htmlFor="email">email</label>
        <input
          className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
          id="email"
          required={true}
          value={user.email}
          type="email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="email"
        />
        <br />
        <label htmlFor="password">password</label>
        <input
          className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
          id="password"
          required={true}
          value={user.password}
          type="password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="password"
        />
        <br></br>
        <button
          type="submit"
          className="cursor-pointer border border-gray-700 px-2 py-1"
        >
          {loading ? "Signing up..." : "Signup"}
        </button>
        <p className="">Already have an account?</p>
        <Link href="/login">Login</Link>
      </form>
    </div>
  );
}
