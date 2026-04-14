import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UpFrom Marketplace Product System",
  description:
    "A sample execution-ready product operating system for the B2B Resource Marketplace.",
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
