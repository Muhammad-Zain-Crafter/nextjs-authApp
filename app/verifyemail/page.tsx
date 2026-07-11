"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function VerifyEmail() {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const verifyUserEmail = async () => {
    try {
      await axios.post("/api/users/verifyemail", { token });
      setVerified(true);
    } catch (error: any) {
      setError(true);
      console.log(error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const urlToken = new URLSearchParams(window.location.search).get("token");
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token) {
      verifyUserEmail();
    } else {
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 text-center">

        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Email Verification
        </h1>

        {loading && (
          <>
            <div className="text-5xl mb-4">⏳</div>
            <p className="text-gray-600">
              Verifying your email...
            </p>
          </>
        )}

        {!loading && verified && (
          <>
            <div className="text-6xl mb-4">✅</div>

            <h2 className="text-2xl font-semibold text-green-600">
              Email Verified!
            </h2>

            <p className="text-gray-600 mt-3">
              Your email has been verified successfully.
            </p>

            <Link
              href="/login"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Go to Login
            </Link>
          </>
        )}

        {!loading && error && (
          <>
            <div className="text-6xl mb-4">❌</div>

            <h2 className="text-2xl font-semibold text-red-600">
              Verification Failed
            </h2>

            <p className="text-gray-600 mt-3">
              Your verification link is invalid or has expired.
            </p>

            <Link
              href="/signup"
              className="inline-block mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
            >
              Back to Signup
            </Link>
          </>
        )}

      </div>
    </div>
  );
}