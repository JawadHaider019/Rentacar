"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useRental } from "@/components/Providers/RentalContext";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { organization, vehicles } = useRental();

  const availableCount = vehicles.filter((v) => v.status === "available").length;
  const bookedCount = vehicles.filter((v) => v.status === "booked").length;
  const utilization =
    vehicles.length > 0 ? Math.round((bookedCount / vehicles.length) * 100) : 0;

  const menuItems = [
    { href: "/", label: "Dashboard", icon: faHome },
    { href: "/inventory", label: "Inventory", icon: faCar, matchPrefix: "/addinventory" },
    { href: "/booking", label: "Booking", icon: faCarOn, badge: availableCount },
    { href: "/records", label: "Records", icon: faClipboardList },
  ];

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

  const isItemActive = (href: string, matchPrefix?: string) => {
    if (href === "/") return pathname === "/";
    if (pathname.startsWith(href)) return true;
    if (matchPrefix && pathname.startsWith(matchPrefix)) return true;
    return false;
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col shrink-0 sticky top-3 h-[calc(100vh-1.5rem)] z-40
          transition-all duration-300 ease-in-out rounded-3xl my-3 ml-3
          ${collapsed ? "w-20" : "w-64"}
          bg-gradient text-white shadow-2xl ring-1 ring-white/10 overflow-hidden
        `}
      >
        {/* Header */}
        <div
          className={`flex items-center p-4 border-b border-white/10 ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!collapsed && (
            <Link href="/" className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <Image
                  src={organization.logo || "/logo.jpg"}
                  alt={organization.name}
                  width={42}
                  height={42}
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-amber-400/50"
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#021c16]" />
              </div>
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300/90">
                  Executive Suite
                </span>
                <h2 className="text-sm font-bold text-white truncate">
                  {organization.name}
                </h2>
                <p className="text-[11px] text-emerald-100/70 truncate">
                  {organization.tagline}
                </p>
              </div>
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <FontAwesomeIcon
              className="text-sm"
              icon={collapsed ? faBars : faChevronLeft}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 overflow-y-auto">
          {!collapsed && (
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200/50">
              Operations
            </p>
          )}
          <ul className="space-y-1.5">
            {menuItems.map((item) => {
              const active = isItemActive(item.href, item.matchPrefix);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      flex items-center px-3.5 py-2.5 rounded-xl transition-all text-sm font-medium
                      ${
                        active
                          ? "bg-white text-[#022c22] shadow-lg font-semibold ring-1 ring-amber-400/30"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }
                      ${collapsed ? "justify-center" : "justify-between"}
                    `}
                    title={collapsed ? item.label : ""}
                  >
                    <span className={`flex items-center ${collapsed ? "" : "gap-3"}`}>
                      <FontAwesomeIcon
                        icon={item.icon}
                        className={`text-sm w-4 ${active ? "text-[#065f46]" : "text-emerald-200/80"}`}
                      />
                      {!collapsed && <span>{item.label}</span>}
                    </span>
                    {!collapsed && typeof item.badge === "number" && (
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-bold tabular-nums ${
                          active
                            ? "bg-emerald-100 text-[#022c22]"
                            : "bg-white/12 text-emerald-100"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Fleet Utilization Mini-Card + Settings */}
        <div className="p-3 border-t border-white/10 space-y-2.5">
          {!collapsed && (
            <div className="rounded-2xl bg-white/8 border border-white/10 p-3">
              <div className="flex items-center justify-between text-[11px] mb-1.5">
                <span className="text-emerald-100/75 font-medium">Fleet Utilization</span>
                <span className="font-bold text-amber-300 tabular-nums">{utilization}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-black/30 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-500"
                  style={{ width: `${utilization}%` }}
                />
              </div>
            </div>
          )}

          <Link
            href="/settings"
            className={`
              flex items-center px-3.5 py-2.5 rounded-xl transition-all text-sm font-medium
              ${
                pathname.startsWith("/settings")
                  ? "bg-white text-[#022c22] shadow-lg font-semibold"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }
              ${collapsed ? "justify-center" : "gap-3"}
            `}
            title="Settings"
          >
            <FontAwesomeIcon icon={faCog} className="text-sm w-4" />
            {!collapsed && <span>Settings</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Menu Trigger */}
      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
        className={`
          lg:hidden fixed top-4 right-4 z-50 w-11 h-11 flex items-center justify-center
          rounded-xl bg-gradient text-white shadow-xl ring-1 ring-white/20
          transition-all duration-300
          ${mobileOpen ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"}
        `}
      >
        <FontAwesomeIcon className="text-lg" icon={faBars} />
      </button>

      {/* Mobile Drawer */}
      <aside
        className={`
          lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-gradient text-white shadow-2xl
          transform transition-transform duration-300 ease-in-out flex flex-col
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 min-w-0"
          >
            <Image
              src={organization.logo || "/logo.jpg"}
              alt={organization.name}
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl object-cover ring-2 ring-amber-400/50 shrink-0"
            />
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300/90">
                Executive Suite
              </span>
              <h2 className="text-sm font-bold text-white truncate">
                {organization.name}
              </h2>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
          >
            <FontAwesomeIcon className="text-lg" icon={faXmark} />
          </button>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200/50">
            Operations
          </p>
          <ul className="space-y-1.5">
            {menuItems.map((item) => {
              const active = isItemActive(item.href, item.matchPrefix);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`
                      flex items-center justify-between px-3.5 py-3 rounded-xl transition-all text-sm font-medium
                      ${
                        active
                          ? "bg-white text-[#022c22] shadow-md font-semibold"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }
                    `}
                  >
                    <span className="flex items-center gap-3">
                      <FontAwesomeIcon icon={item.icon} className="text-sm w-4" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-bold tabular-nums ${
                          active
                            ? "bg-emerald-100 text-[#022c22]"
                            : "bg-white/15 text-white"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-3 border-t border-white/10">
          <Link
            href="/settings"
            onClick={() => setMobileOpen(false)}
            className={`
              flex items-center gap-3 px-3.5 py-3 rounded-xl transition-all text-sm font-medium
              ${
                pathname.startsWith("/settings")
                  ? "bg-white text-[#022c22] shadow-md font-semibold"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }
            `}
          >
            <FontAwesomeIcon icon={faCog} className="text-sm w-4" />
            <span>Settings</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/55 backdrop-blur-[2px] z-40"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
