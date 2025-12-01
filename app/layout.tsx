import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Kolabor8 - Doura National College",
  description: "Learning Management System for Doura National College",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <div className="pt-[100px]">
          {children}
        </div>
      </body>
    </html>
  );
}
