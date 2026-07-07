import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Holding Out",
  description: "Memory Game based on This is Not a Hat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
