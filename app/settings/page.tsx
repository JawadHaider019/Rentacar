"use client";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faUpload,
  faRightFromBracket,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

type TabType = "profile" | "security" | "logout";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [openDropdown, setOpenDropdown] = useState<TabType | null>(null);
  const router = useRouter();

  const handleLogout = () => {
    console.log("Logging out...");
    router.push("/auth");
  };

  const tabs = [
    {
      id: "profile" as TabType,
      label: "Organization Profile",
      icon: faUser,
      description: "Manage your organization details",
    },
    {
      id: "security" as TabType,
      label: "Login & Security",
      icon: faLock,
      description: "Update password and security settings",
    },
    {
      id: "logout" as TabType,
      label: "Logout",
      icon: faRightFromBracket,
      description: "Sign out from your account",
    },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="min-h-screen flex p-2 sm:p-3"   >
      <div className="w-full mx-auto bg-white rounded-2xl shadow-xl flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar (desktop & tablet) */}
        <aside className="hidden md:block w-80 border-r border-gray-100 bg-white p-6 shrink-0">
          <div className="sticky top-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Settings</h2>
            <p className="text-gray-600 text-sm mb-6">
              Manage your organization preferences
            </p>

            <nav className="space-y-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const isLogout = tab.id === "logout";

                return (
                  <button
                    key={tab.id}
                    onClick={() =>
                      isLogout ? handleLogout() : setActiveTab(tab.id)
                    }
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group
                      ${
                        isLogout
                          ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-300"
                          : isActive
                          ? "bg-gradient text-secondary shadow-sm"
                          : "text-primary hover:bg-gray-50 hover:text-gray-900 border border-gray-300"
                      }`}
                  >
                    <FontAwesomeIcon icon={tab.icon} className="text-lg" />
                    <div className="flex-1 text-left">
                      <div className="font-semibold">{tab.label}</div>
                      <div
                        className={`text-xs ${
                          isLogout
                            ? "text-red-600"
                            : isActive
                            ? "text-secondary"
                            : "text-gray-500"
                        }`}
                      >
                        {tab.description}
                      </div>
                    </div>
                    {!isLogout && (
                      <span
                        className={`text-xs text-primary transition-transform ${
                          isActive ? "rotate-90 text-secondary" : ""
                        }`}
                      >
                        ▶
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content (desktop & tablet) */}
        <main className="hidden md:block flex-1 p-4 bg-gray-70">
          
            {activeTab !== "logout" && currentTab && (
              <>
                <div className="mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">
                    {currentTab.label}
                  </h1>
                  <p className="text-gray-600 mt-1">{currentTab.description}</p>
                </div>
                {activeTab === "profile" && <ProfileContent />}
                {activeTab === "security" && <SecurityContent />}
              </>
            )}
        </main>

        {/* Mobile Accordion */}
        <div className="md:hidden w-full">
          <div className="p-4 border-b border-gray-100 bg-white">
            <h1 className="text-xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 text-sm mt-1">
              Manage your organization preferences
            </p>
          </div>

          {tabs.map((tab) => {
            const isOpen = openDropdown === tab.id;
            const isLogout = tab.id === "logout";

            return (
              <div
                key={tab.id}
                className="border-b border-gray-100 last:border-b-0"
              >
                <button
                  onClick={() =>
                    isLogout
                      ? handleLogout()
                      : setOpenDropdown(isOpen ? null : tab.id)
                  }
                  className={`w-full flex justify-between items-center px-4 py-4 text-sm font-medium transition-all duration-200
                    ${
                      isLogout
                        ? "bg-red-50 text-red-600 hover:bg-red-100"
                        : isOpen
                        ? "bg-secondary text-secondary"
                        : "text-primary hover:bg-gray-50"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg text-lg ${
                        isLogout
                          ? "text-red-600"
                          : isOpen
                          ? "text-secondary"
                          : "text-primary"
                      }`}
                    >
                      <FontAwesomeIcon icon={tab.icon} />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">{tab.label}</div>
                      <div
                        className={`text-xs ${
                          isLogout ? "text-red-400" : "text-gray-500"
                        }`}
                      >
                        {tab.description}
                      </div>
                    </div>
                  </div>
                  {!isLogout && (
                    <span
                      className={`text-xs transition-transform duration-300 ${
                        isOpen ? "rotate-90 text-secondary" : "text-primary"
                      }`}
                    >
                      ▶
                    </span>
                  )}
                </button>

                {!isLogout && (
                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? "max-h-[800px]" : "max-h-0"
                    }`}
                  >
                    <div className="p-4 bg-gray-50 border-t border-gray-100">
                      {tab.id === "profile" && <ProfileContent />}
                      {tab.id === "security" && <SecurityContent />}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ProfileContent() {
  return (
    <div className="space-y-6">
      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative">
            <img
              src="/logo.jpg"
              alt="Organization Logo"
              className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
            />
            <div className="absolute -top-2 -right-2 bg-red-700 text-white p-1 rounded-full text-xs">
              <FontAwesomeIcon icon={faXmark} />
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Organization Logo
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Recommended: Square image, at least 200×200px, PNG or JPG format
            </p>
            <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
              <button className="btn-primary px-6 py-3 rounded-lg font-semibold transition-all duration-200 bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md flex items-center gap-2">
                <FontAwesomeIcon icon={faUpload} /> Upload New
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Organization Information
        </h3>
        <form className="space-y-5">
          {[
            {
              label: "Organization Name",
              type: "text",
              defaultValue: "My Organization",
              required: true,
            },
            {
              label: "Email Address",
              type: "email",
              defaultValue: "organization@example.com",
              required: true,
            },
            {
              label: "Phone Number",
              type: "tel",
              placeholder: "+92 (555) 0000000",
              required: false,
            },
          ].map((field, index) => (
            <div key={index} className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                {field.label}{" "}
                {field.required && <span className="text-red-500">*</span>}
              </label>
              <input {...field} className="input" />
            </div>
          ))}
          <div className="flex flex-wrap gap-3 pt-2">
            <button className="btn-primary px-6 py-3 rounded-lg font-semibold transition-all duration-200 bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SecurityContent() {
  return (
    <div className="space-y-3">
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Change Password
        </h3>
        <form className="space-y-4">
          {[
            { label: "Current Password", placeholder: "Enter current password" },
            { label: "New Password", placeholder: "Enter new password" },
            {
              label: "Confirm New Password",
              placeholder: "Confirm your new password",
            },
          ].map((field, index) => (
            <div key={index} className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                {field.label} <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder={field.placeholder}
                className="input"
                required
              />
            </div>
          ))}
          <div className="pt-2">
            <button className="btn-primary px-6 py-3 rounded-lg font-semibold transition-all duration-200 bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md">
              Update Password
            </button>
          </div>
        </form>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 border border-gray-300">
        <h3 className="text-lg font-semibold text-primary mb-2">
          Security Tips
        </h3>
        <ul className="text-sm space-y-1">
          {[
            "Use a strong, unique password",
            "Enable two-factor authentication if available",
            "Update your password regularly",
            "Never share your login credentials",
          ].map((tip, index) => (
            <li key={index}>• {tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
