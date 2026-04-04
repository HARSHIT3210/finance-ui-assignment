import type { Metadata } from "next";
import { Geist, Figtree } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinanceIQ — Finance Dashboard",
  description: "Track and understand your financial activity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full", geist.variable, "font-sans", figtree.variable)}>
      <body className="h-full antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
