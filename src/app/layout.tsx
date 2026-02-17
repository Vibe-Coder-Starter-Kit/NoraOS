import type { Metadata } from "next";
import { NoraOSProvider } from "@/lib/context";
import "./globals.css";

export const metadata: Metadata = {
  title: "NoraOS - My Awesome Day!",
  description: "Nora's personal organization and rewards dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <NoraOSProvider>{children}</NoraOSProvider>
      </body>
    </html>
  );
}
