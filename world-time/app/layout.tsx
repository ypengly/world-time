import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import "./globals.css";

const digital = Orbitron({ subsets: ["latin"], variable: "--font-digital" });

export const metadata: Metadata = {
  title: "World Time – Live Digital Clock",
  description: "Live digital clocks for Sweden, Pakistan, Cambodia and the world.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={digital.variable}>{children}</body>
    </html>
  );
}
