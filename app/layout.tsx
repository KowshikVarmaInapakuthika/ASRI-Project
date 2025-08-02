import "./globals.css";
import type { Metadata } from "next";
import { Sidebar } from "@/components/ui/sidebar";

export const metadata: Metadata = {
  title: "ASRI Dashboard",
  description: "Cosmic Risk Insights",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Sidebar />
        <main className="ml-20">{children}</main>
      </body>
    </html>
  );
}
