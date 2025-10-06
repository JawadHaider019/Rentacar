"use client";

import { useState } from "react";
import Image from "next/image";

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white rounded-3xl shadow-2xl md:h-[95vh] overflow-hidden">
        {/* Left Side (Image) */} 
        <div className="relative w-full md:w-1/2 h-64 sm:h-80 md:h-auto">
          <Image
            src="/carbanner.jpg"
            alt="auth image"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4 sm:p-6 md:p-7">
            <h2 className="text-white text-xl sm:text-2xl font-bold">
              Your Journey Begins Here
            </h2>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-10">
          <div className="w-full max-w-md">
            <div className="text-center mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 ">
                {mode === "login" ? "Welcome Back" : "Create Account"}
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                {mode === "login"
                  ? "Sign in to continue your journey"
                  : "Join us to get started"}
              </p>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-3 sm:gap-4">
              <div className="grid gap-3 sm:gap-4">
                {mode === "login" ? (
                  <>
                    <input
                      placeholder="Enter your email"
                      type="email"
                      className="input"
                    />
                    <input
                      placeholder="Enter your password"
                      type="password"
                      className="input"
                    />
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="input"
                      />
                      <input
                        type="text"
                        placeholder="Organization"
                        className="input"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="CNIC (without dashes)"
                      className="input"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="input"
                    />
                    <input
                      placeholder="Email Address"
                      type="email"
                      className="input"
                    />
                    <input
                      placeholder="Create Password"
                      type="password"
                      className="input"
                    />
                  </>
                )}
              </div>

              <button className="btn btn-primary" type="submit">
                {mode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>

            {/* Switch login/signup */}
            <div className="mt-4 sm:mt-6 text-center">
              <p className="text-gray-600 text-sm sm:text-base">
                {mode === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}{" "}
                <span
                  onClick={() =>
                    setMode(mode === "login" ? "signup" : "login")
                  }
                  className="primary-text font-bold cursor-pointer hover:opacity-80 transition-opacity"
                >
                  {mode === "login" ? "Sign Up" : "Login"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
