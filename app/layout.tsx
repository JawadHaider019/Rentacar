// app/layout.tsx
import Sidebar from '../components/Sidebar';
import type { Metadata } from "next";
import "./globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css"; 
config.autoAddCss 

export const metadata: Metadata = {
  title: "Rent A Car",
  description: "Premium car rental service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar />
          <main className="flex-1 min-h-screen overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}