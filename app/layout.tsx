import type { Metadata } from "next";
import "./globals.css";
import { clsx } from "clsx";

const fontStack = clsx("font-sans antialiased");

export const metadata: Metadata = {
  title: "Agentic Support Hub",
  description:
    "A guided support experience that helps you define needs, explore solutions, and take action quickly."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className={fontStack}>{children}</body>
    </html>
  );
}
