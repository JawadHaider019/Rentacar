"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCar,
  faCarOn,
  faScrewdriverWrench,
  faPlus,
  faArrowRight,
  faChartLine,
  faUserTie,
  faCalendarCheck,
  faLocationDot,
  faCircleCheck,
  faClock,
  faCrown,
} from "@fortawesome/free-solid-svg-icons";
import { useRental } from "@/components/Providers/RentalContext";

export default function DashboardPage() {
  const { vehicles, bookings, drivers, maintenance, organization } = useRental();

  const stats = useMemo(() => {
    const total = vehicles.length;
    const available = vehicles.filter((v) => v.status === "available").length;
    const booked = vehicles.filter((v) => v.status === "booked").length;
    const inMaintenance = vehicles.filter((v) => v.status === "maintenance").length;
    const utilization = total > 0 ? Math.round((booked / total) * 100) : 0;

    const recordedRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const activeDailyPotential = vehicles
      .filter((v) => v.status === "booked")
      .reduce((sum, v) => sum + (v.dailyRate || 0), 0);

    const activeMaintenanceCost = maintenance
      .filter((m) => m.status === "in-progress")
      .reduce((sum, m) => sum + (m.estimatedCost || 0), 0);

    return {
      total,
      available,
      booked,
      inMaintenance,
      utilization,
      recordedRevenue,
      activeDailyPotential,
      activeMaintenanceCost,
    };
  }, [vehicles, bookings, maintenance]);

  const categoryBreakdown = useMemo(() => {
    const map = new Map<
      string,
      { type: string; total: number; available: number; booked: number; avgRate: number; rateSum: number }
    >();
    vehicles.forEach((v) => {
      const key = v.type || "Other";
      const entry = map.get(key) || {
        type: key,
        total: 0,
        available: 0,
        booked: 0,
        avgRate: 0,
        rateSum: 0,
      };
      entry.total += 1;
      if (v.status === "available") entry.available += 1;
      if (v.status === "booked") entry.booked += 1;
      entry.rateSum += v.dailyRate || 0;
      entry.avgRate = Math.round(entry.rateSum / entry.total);
      map.set(key, entry);
    });
    return Array.from(map.values());
  }, [vehicles]);

  const readySpotlight = useMemo(
    () => vehicles.filter((v) => v.status === "available").slice(0, 3),
    [vehicles]
  );

  const getVehicleName = (vehicleId: number) => {
    const v = vehicles.find((item) => item.id === vehicleId);
    return v ? `${v.make} ${v.model}` : `Vehicle #${vehicleId}`;
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Executive Hero Command Bar */}
        <header className="luxury-hero rounded-3xl p-6 sm:p-8 text-white shadow-xl ring-1 ring-white/10 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-amber-300/25 text-[11px] font-semibold tracking-wide text-amber-200">
                <FontAwesomeIcon icon={faCrown} className="w-3 h-3 text-amber-300" />
                <span>EXECUTIVE FLEET COMMAND</span>
                <span className="text-white/40">•</span>
                <span className="text-emerald-200">
                  {stats.available} of {stats.total} Ready
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                {organization.name}
              </h1>
              <p className="text-emerald-100/80 text-sm sm:text-base max-w-2xl">
                Real-time fleet utilization, concierge dispatch, driver roster, and maintenance ledger.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/booking"
                className="px-5 py-3 rounded-xl bg-white text-[#022c22] font-bold text-sm shadow-lg hover:bg-amber-50 transition-all inline-flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faCarOn} className="w-4 h-4 text-emerald-700" />
                New Reservation
              </Link>
              <Link
                href="/addinventory"
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 backdrop-blur-sm transition-all inline-flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faPlus} className="w-4 h-4 text-amber-300" />
                Add Vehicle
              </Link>
            </div>
          </div>
        </header>

        {/* Executive KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          <div className="card-interactive p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow text-slate-400">Total Fleet</p>
                <p className="text-3xl font-extrabold text-slate-900 mt-2 tabular-nums">
                  {stats.total}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 ring-1 ring-emerald-900/10 text-[#022c22] flex items-center justify-center">
                <FontAwesomeIcon icon={faCar} className="text-lg" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                {stats.available} Ready
              </span>
              <span className="inline-flex items-center gap-1.5 text-blue-700 font-semibold">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                {stats.booked} Booked
              </span>
            </div>
          </div>

          <div className="card-interactive p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow text-slate-400">Utilization Rate</p>
                <p className="text-3xl font-extrabold text-slate-900 mt-2 tabular-nums">
                  {stats.utilization}%
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-blue-50 ring-1 ring-blue-900/10 text-blue-700 flex items-center justify-center">
                <FontAwesomeIcon icon={faChartLine} className="text-lg" />
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient rounded-full transition-all duration-500"
                  style={{ width: `${stats.utilization}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                {stats.booked} active trip{stats.booked === 1 ? "" : "s"} in progress
              </p>
            </div>
          </div>

          <div className="card-interactive p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow text-slate-400">Booking Revenue</p>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tabular-nums">
                  Rs {stats.recordedRevenue.toLocaleString()}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-amber-50 ring-1 ring-amber-900/10 text-amber-700 flex items-center justify-center">
                <FontAwesomeIcon icon={faCalendarCheck} className="text-lg" />
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-4 pt-3 border-t border-slate-100 tabular-nums">
              + <span className="font-bold text-emerald-800">Rs {stats.activeDailyPotential.toLocaleString()}</span>/day active run rate
            </p>
          </div>

          <div className="card-interactive p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow text-slate-400">In Service</p>
                <p className="text-3xl font-extrabold text-slate-900 mt-2 tabular-nums">
                  {stats.inMaintenance}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-slate-100 ring-1 ring-slate-900/10 text-slate-700 flex items-center justify-center">
                <FontAwesomeIcon icon={faScrewdriverWrench} className="text-lg" />
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-4 pt-3 border-t border-slate-100 tabular-nums">
              Est. open repair:{" "}
              <span className="font-bold text-slate-900">
                Rs {stats.activeMaintenanceCost.toLocaleString()}
              </span>
            </p>
          </div>
        </section>

        {/* Middle Row: Fleet Composition + Driver Roster */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="eyebrow text-emerald-800">Distribution</p>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                    Fleet Composition
                  </h2>
                </div>
                <Link
                  href="/inventory"
                  className="text-xs font-bold text-[#022c22] hover:text-emerald-700 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 transition-colors"
                >
                  Manage Fleet
                  <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                </Link>
              </div>

              {/* Segmented Bar */}
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex mb-3">
                {stats.total > 0 && (
                  <>
                    <div
                      className="bg-emerald-600 h-full transition-all"
                      style={{ width: `${(stats.available / stats.total) * 100}%` }}
                      title={`Available: ${stats.available}`}
                    />
                    <div
                      className="bg-blue-600 h-full transition-all"
                      style={{ width: `${(stats.booked / stats.total) * 100}%` }}
                      title={`Booked: ${stats.booked}`}
                    />
                    <div
                      className="bg-amber-500 h-full transition-all"
                      style={{ width: `${(stats.inMaintenance / stats.total) * 100}%` }}
                      title={`Maintenance: ${stats.inMaintenance}`}
                    />
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-600 mb-6">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  Available ({stats.available})
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  Booked ({stats.booked})
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Maintenance ({stats.inMaintenance})
                </span>
              </div>

              <div className="space-y-2.5">
                {categoryBreakdown.map((cat) => (
                  <div
                    key={cat.type}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/90 border border-slate-100 hover:border-slate-200 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-[#022c22] shadow-2xs">
                        <FontAwesomeIcon icon={faCar} className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {cat.type}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {cat.total} vehicle{cat.total === 1 ? "" : "s"} · Avg Rs{" "}
                          {cat.avgRate.toLocaleString()}/day
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                        {cat.available} ready
                      </span>
                      {cat.booked > 0 && (
                        <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">
                          {cat.booked} out
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Driver Roster */}
          <div className="lg:col-span-5 card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="eyebrow text-emerald-800">Chauffeurs</p>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">Driver Roster</h2>
              </div>
              <span className="w-9 h-9 rounded-xl bg-emerald-50 text-[#022c22] flex items-center justify-center">
                <FontAwesomeIcon icon={faUserTie} className="w-4 h-4" />
              </span>
            </div>

            <div className="space-y-3">
              {drivers.map((driver) => {
                const statusBadge =
                  driver.status === "available"
                    ? "bg-emerald-100 text-emerald-800"
                    : driver.status === "assigned"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-slate-100 text-slate-700";

                return (
                  <div
                    key={driver.id}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient text-amber-200 font-bold text-sm flex items-center justify-center shrink-0 shadow-xs">
                        {driver.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {driver.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate tabular-nums">
                          {driver.experienceYears} yrs exp · Rs{" "}
                          {driver.dailyRate.toLocaleString()}/day
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize shrink-0 ${statusBadge}`}
                    >
                      {driver.status.replace("-", " ")}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Ready-to-Dispatch Showroom Spotlight */}
        {readySpotlight.length > 0 && (
          <section className="card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="eyebrow text-emerald-800">Showroom Spotlight</p>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  Ready for Immediate Dispatch
                </h2>
              </div>
              <Link
                href="/booking"
                className="text-xs font-bold text-[#022c22] hover:text-emerald-700 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 transition-colors"
              >
                View All Available
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {readySpotlight.map((v) => (
                <div
                  key={v.id}
                  className="group rounded-2xl border border-slate-200/80 overflow-hidden bg-slate-50/50 hover:bg-white hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-36 bg-slate-200 overflow-hidden">
                    <Image
                      src={v.image || "/car.jpg"}
                      alt={`${v.make} ${v.model}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 text-xs font-bold text-white tracking-wide">
                      {v.licensePlate}
                    </span>
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-white text-[11px] font-semibold backdrop-blur-sm">
                      Ready
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 truncate">
                        {v.make} {v.model}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {v.year} • {v.fuelType}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-extrabold text-[#022c22] tabular-nums">
                        Rs {(v.dailyRate ?? 0).toLocaleString()}
                      </p>
                      <Link
                        href="/booking"
                        className="text-[11px] font-bold text-emerald-700 hover:underline"
                      >
                        Reserve →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Row: Recent Bookings + Maintenance Log */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="eyebrow text-emerald-800">Reservations</p>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  Recent Bookings
                </h2>
              </div>
              <Link
                href="/records"
                className="text-xs font-bold text-[#022c22] hover:text-emerald-700 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 transition-colors"
              >
                All Records
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            </div>

            {bookings.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-sm">
                No bookings recorded yet.
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.slice(0, 4).map((booking, idx) => (
                  <div
                    key={booking.id || idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Image
                        src="/car.jpg"
                        alt="Vehicle"
                        width={48}
                        height={48}
                        className="w-12 h-12 rounded-xl object-cover shrink-0 border border-slate-200"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {booking.fullName} —{" "}
                          <span className="text-[#065f46]">
                            {getVehicleName(booking.vehicleId)}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500 flex flex-wrap items-center gap-2 mt-0.5">
                          <span className="inline-flex items-center gap-1">
                            <FontAwesomeIcon icon={faLocationDot} className="w-3 h-3 text-slate-400" />
                            {booking.destinationLocation || "Local"}
                          </span>
                          <span>•</span>
                          <span className="tabular-nums">
                            {booking.startDateTime?.split("T")[0] || "TBD"} →{" "}
                            {booking.endDateTime?.split("T")[0] || "TBD"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800">
                        {booking.driverType === "ourDriver" ? "Chauffeur" : "Self Drive"}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900 tabular-nums">
                        Rs {(booking.totalPrice || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="eyebrow text-emerald-800">Workshop</p>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  Maintenance Log
                </h2>
              </div>
              <Link
                href="/inventory"
                className="text-xs font-bold text-[#022c22] hover:text-emerald-700 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 transition-colors"
              >
                Open Inventory
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-3">
              {maintenance.slice(0, 3).map((record) => {
                const inProgress = record.status === "in-progress";
                return (
                  <div
                    key={record.id}
                    className={`p-4 rounded-xl border ${
                      inProgress
                        ? "border-amber-200/80 bg-amber-50/40"
                        : "border-slate-100 bg-slate-50/70"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {getVehicleName(record.vehicleId)}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {record.shopName} · {record.issues.length} issue
                          {record.issues.length === 1 ? "" : "s"}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          inProgress
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={inProgress ? faClock : faCircleCheck}
                          className="w-3 h-3"
                        />
                        {inProgress ? "In Progress" : "Completed"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-600 mt-3 pt-2.5 border-t border-black/5 tabular-nums">
                      <span>
                        {inProgress
                          ? `Expected: ${record.expectedEndDate}`
                          : `Completed: ${record.endDate || record.expectedEndDate}`}
                      </span>
                      <span className="font-bold text-slate-900">
                        Rs {(record.actualCost ?? record.estimatedCost).toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
