"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faUpload,
  faRightFromBracket,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import { useRental } from "@/components/Providers/RentalContext";

type TabType = "profile" | "security" | "logout";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>("profile");
  const [openDropdown, setOpenDropdown] = useState<TabType | null>(null);
  const router = useRouter();
  const { showToast } = useRental();

  const handleLogout = () => {
    showToast("Signed out", "info", "Redirecting to login...");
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
    <div className="min-h-screen bg-[#f4f6f8] flex p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto card flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar (desktop & tablet) */}
        <aside className="hidden md:block w-80 border-r border-slate-100 bg-white p-6 shrink-0">
          <div className="sticky top-6">
            <p className="eyebrow text-emerald-800">Workspace</p>
            <h2 className="text-2xl font-bold text-slate-900 mt-0.5 mb-1">Settings</h2>
            <p className="text-slate-500 text-sm mb-6">
              Manage your organization preferences
            </p>

            <nav className="space-y-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const isLogout = tab.id === "logout";

                return (
                  <button
                    key={tab.id}
                    onClick={() =>
                      isLogout ? handleLogout() : setActiveTab(tab.id)
                    }
                    className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                      ${
                        isLogout
                          ? "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                          : isActive
                          ? "bg-gradient text-white shadow-sm"
                          : "text-gray-700 hover:bg-slate-50 border border-gray-200"
                      }`}
                  >
                    <FontAwesomeIcon icon={tab.icon} className="text-base w-4" />
                    <div className="flex-1 text-left">
                      <div className="font-semibold">{tab.label}</div>
                      <div
                        className={`text-xs ${
                          isLogout
                            ? "text-red-500"
                            : isActive
                            ? "text-emerald-100"
                            : "text-gray-500"
                        }`}
                      >
                        {tab.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content (desktop & tablet) */}
        <main className="hidden md:block flex-1 p-6 lg:p-8 bg-slate-50/70">
          {activeTab !== "logout" && currentTab && (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">
                  {currentTab.label}
                </h1>
                <p className="text-gray-600 text-sm mt-1">{currentTab.description}</p>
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
                        ? "bg-gradient text-white"
                        : "text-primary hover:bg-gray-50"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <FontAwesomeIcon icon={tab.icon} className="text-base" />
                    <div className="text-left">
                      <div className="font-semibold">{tab.label}</div>
                      <div
                        className={`text-xs ${
                          isLogout
                            ? "text-red-500"
                            : isOpen
                            ? "text-emerald-100"
                            : "text-gray-500"
                        }`}
                      >
                        {tab.description}
                      </div>
                    </div>
                  </div>
                </button>

                {!isLogout && isOpen && (
                  <div className="p-4 bg-slate-50 border-t border-gray-100">
                    {tab.id === "profile" && <ProfileContent />}
                    {tab.id === "security" && <SecurityContent />}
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
  const { organization, updateOrganization, resetDemoData } = useRental();
  const [form, setForm] = useState(organization);

  useEffect(() => {
    setForm(organization);
  }, [organization]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrganization(form);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <Image
            src={form.logo || "/logo.jpg"}
            width={96}
            height={96}
            alt="Organization Logo"
            className="w-24 h-24 rounded-2xl object-cover border-2 border-gray-100 shadow-sm"
          />
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Organization Logo
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Recommended: Square image, at least 200×200px, PNG or JPG format
            </p>
            <label className="btn btn-primary cursor-pointer">
              <FontAwesomeIcon icon={faUpload} /> Upload New Logo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const url = URL.createObjectURL(file);
                    setForm((prev) => ({ ...prev, logo: url }));
                    updateOrganization({ logo: url });
                  }
                }}
              />
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Organization Information
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">
                Organization Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">
                Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+92 300 0000000"
                className="input"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Office Address
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="input"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="btn btn-secondary text-xs"
            >
              <FontAwesomeIcon icon={faRotateLeft} /> Reset Demo Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function SecurityContent() {
  const { showToast } = useRental();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast("Password too short", "error", "Use at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast("Passwords do not match", "error", "Please confirm your new password.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showToast("Password updated", "success", "Your account credentials are up to date.");
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Change Password
        </h3>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Current Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              New Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Confirm New Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your new password"
              className="input"
              required
            />
          </div>
          <div className="pt-2">
            <button type="submit" className="btn btn-primary">
              Update Password
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <h3 className="text-base font-semibold text-primary mb-2">
          Security Best Practices
        </h3>
        <ul className="text-sm text-gray-600 space-y-1.5">
          <li>• Use a strong, unique password with letters, numbers, and symbols</li>
          <li>• Rotate staff credentials whenever an operator leaves</li>
          <li>• Never share your organization admin login credentials</li>
        </ul>
      </div>
    </div>
  );
}
