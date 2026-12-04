"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useRental } from "@/components/Providers/RentalContext";

const Auth = () => {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [orgName, setOrgName] = useState("");
  const router = useRouter();
  const { showToast, updateOrganization } = useRental();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "signup" && orgName.trim()) {
      updateOrganization({ name: orgName.trim(), email: email.trim() || undefined });
    }
    showToast(
      mode === "login" ? "Welcome back!" : "Account created",
      "success",
      "Signed in to your fleet dashboard."
    );
    router.push("/");
  };

  return (
    <div className="min-h-screen luxury-hero flex items-center justify-center p-4 sm:p-6">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl shadow-2xl ring-1 ring-white/15 md:min-h-[620px] overflow-hidden">
        {/* Left Side (Image) */}
        <div className="relative w-full md:w-1/2 h-56 sm:h-72 md:h-auto">
          <Image
            src="/carbanner.jpg"
            alt="Emerald Fleet Banner"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <span className="inline-block w-fit px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-emerald-200 text-xs font-semibold mb-3">
              Fleet Management Suite
            </span>
            <h2 className="text-white text-2xl sm:text-3xl font-bold leading-tight">
              Your Journey Begins Here
            </h2>
            <p className="text-gray-200 text-sm mt-1.5">
              Manage vehicles, bookings, drivers, and maintenance in one place.
            </p>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div className="text-center mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {mode === "login" ? "Welcome Back" : "Create Account"}
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                {mode === "login"
                  ? "Sign in to access your rental dashboard"
                  : "Register your rental business to get started"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
              {mode === "signup" && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="input"
                    />
                    <input
                      type="text"
                      required
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder="Organization Name"
                      className="input"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="CNIC (e.g. 42101-1234567-1)"
                    className="input"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="input"
                  />
                </>
              )}

              <input
                placeholder="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
              />

              <div className="relative">
                <input
                  placeholder={mode === "login" ? "Password" : "Create Password"}
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input !pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} className="w-4 h-4" />
                </button>
              </div>

              <button className="btn btn-primary mt-1" type="submit">
                {mode === "login" ? "Sign In" : "Create Account"}
                <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                {mode === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => setMode(mode === "login" ? "signup" : "login")}
                  className="text-primary font-bold cursor-pointer hover:underline"
                >
                  {mode === "login" ? "Sign Up" : "Sign In"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
