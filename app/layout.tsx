import Sidebar from "../components/Sidebar";
import { RentalProvider } from "../components/Providers/RentalContext";
import type { Metadata } from "next";
import "./globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Emerald Fleet — Rent A Car Management",
  description: "Modern car rental fleet, booking, maintenance, and records management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900">
        <RentalProvider>
          <div className="flex min-h-screen bg-slate-50">
            <Sidebar />
            <main className="flex-1 min-w-0 min-h-screen overflow-x-hidden">
              {children}
            </main>
          </div>
        </RentalProvider>
      </body>
    </html>
  );
}
