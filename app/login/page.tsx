"use client"
import React from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";


export default function Login() {
   const [user, setUser] = React.useState(
        {
            email: "",
            password: ""
        }
    )
    const onLogin = async () => {

    }
    return (
        <div className="flex flex-col justify-center items-center min-h-screen py-2">
            <h1 className="text-blue-700 text-lg font-bold">Login</h1>
            <br></br>
            <label
            htmlFor="email">email</label>
            <input className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
             id="email" value={user.email} 
             type="email"
             onChange={(e) => setUser({...user, email: e.target.value})} 
             placeholder="email"/>

             <label htmlFor="password">password</label>
            <input className="p-2 border border-gray-400 rounded-lg focus:outline-none focus:border-gray-300"
             id="password" value={user.password} 
             type="password"
             onChange={(e) => setUser({...user, password: e.target.value})} 
             placeholder="password"/>
            <br></br>
             <button className="cursor-pointer border border-gray-700 px-2 py-1"
             onClick={onLogin}>
                Login
             </button>
             <p className="">
                Don't have an account
             </p>
             <button className="cursor-pointer border border-gray-700 px-2 py-1">
             <Link 
             href="/signup">Signup</Link>
             </button>
        </div>
    )
}