"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faCog,
  faBars,
  faChevronLeft,
  faCar,
  faCarOn,
  faClipboardList,
} from "@fortawesome/free-solid-svg-icons";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { href: "/", label: "Dashboard", icon: faHome },
    { href: "/inventory", label: "Inventory", icon: faCar },
    { href: "/booking", label: "Booking", icon: faCarOn },
    { href: "/records", label: "Records", icon: faClipboardList },
  ];

  // 🔹 Prevent background scroll when mobile sidebar is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

 
  if (pathname.startsWith("/auth")) {
    return null;
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={`
          hidden lg:flex fixed lg:relative inset-y-0 left-0 z-40
          transition-all duration-300 ease-in-out rounded-3xl my-2 ml-2 
          ${collapsed ? "w-17" : "w-65"}
          bg-gradient text-secondary shadow-lg overflow-hidden 
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {!collapsed && (
              <div className="flex items-center space-x-3">
                <img
                  src="/logo.jpg"
                  alt="Admin Logo"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <h2 className="text-lg font-bold text-secondary">
                    Business Name
                  </h2>
                  <p className="text-sm text-secondary">small text here</p>
                </div>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-1 rounded-md hover:bg-secondary hover:text-white text-secondary"
              title={collapsed ? "Expand" : "Collapse"}
            >
              <FontAwesomeIcon
                className="text-xl"
                icon={collapsed ? faBars : faChevronLeft}
              />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      flex items-center p-3 rounded-lg transition-all
                      ${
                        pathname === item.href
                          ? "bg-primary text-primary shadow-md"
                          : "hover:bg-secondary text-secondary"
                      }
                      ${collapsed ? "justify-center" : "space-x-3"}
                    `}
                    title={collapsed ? item.label : ""}
                  >
                    <FontAwesomeIcon icon={item.icon} className="text-lg" />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Settings pinned at bottom */}
          <div className={`p-3 ${collapsed ? "text-center" : ""}`}>
            <Link
              href="/settings"
              className={`
                flex items-center p-3 rounded-lg transition-all
                text-secondary hover:bg-secondary
                ${collapsed ? "justify-center" : "space-x-3"}
              `}
              title="Settings"
            >
              <FontAwesomeIcon icon={faCog} className="text-lg" />
              {!collapsed && <span>Settings</span>}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className={`
          lg:hidden fixed top-4 right-0 z-50 p-2 w-16
          rounded-l-2xl bg-secondary text-white shadow-md
          transform transition-all duration-300 ease-in-out
          ${
            mobileOpen
              ? "translate-x-full opacity-0"
              : "translate-x-0 opacity-100"
          }
        `}
      >
        <FontAwesomeIcon className="text-lg" icon={faBars} />
      </button>

      {/* Mobile Sidebar */}
      <div
        className={`
          lg:hidden fixed inset-y-0 left-0 z-40
          transform transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          w-16 bg-gradient text-white shadow-lg
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-center p-4 border-b border-gray-200">
            <button onClick={() => setMobileOpen(false)} className="text-white">
              <FontAwesomeIcon className="text-lg" icon={faChevronLeft} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 py-1">
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      flex items-center justify-center px-6 py-3 transition-all
                      ${
                        pathname === item.href
                          ? "bg-primary text-primary shadow-md"
                          : "hover:bg-secondary hover:text-white"
                      }
                    `}
                    title={item.label}
                    onClick={() => setMobileOpen(false)}
                  >
                    <FontAwesomeIcon icon={item.icon} className="text-lg" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Settings pinned at bottom */}
          <div className="p-3 text-center">
            <Link
              href="/settings"
              className={`
                flex items-center justify-center px-6 py-3 transition-all
                text-secondary hover:bg-secondary
              `}
              title="Settings"
              onClick={() => setMobileOpen(false)}
            >
              <FontAwesomeIcon icon={faCog} className="text-lg" />
            </Link>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-30"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
